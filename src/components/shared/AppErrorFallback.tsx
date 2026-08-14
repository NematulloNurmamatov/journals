"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { RefreshCw, Trash2, Home, Copy, ChevronRight } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { clearSiteCacheAndReload } from "@/utils";

interface AppErrorFallbackProps {
  /** Tashlangan xato, agar bo'lsa. */
  error?: unknown;
  /** Ixtiyoriy yumshoq qayta urinish — sahifani qayta yuklamasdan. */
  onReset?: () => void;
}

type FailureKind = "offline" | "stale-build" | "runtime";

/** Foydalanuvchiga ko'rsatiladigan va hisobotga tushadigan mashina o'qiydigan yorliq. */
const FAILURE_CODE: Record<FailureKind, string> = {
  offline: "NETWORK · OFFLINE",
  "stale-build": "BUILD · STALE_CHUNK",
  runtime: "RUNTIME · UNHANDLED",
};

const getErrorMessage = (error: unknown): string => {
  if (!error) return "";
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message ?? "");
  }
  return "";
};

const getErrorStack = (error: unknown): string =>
  error instanceof Error && error.stack ? error.stack : "";

const isChunkLoadError = (message: string): boolean =>
  /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError/i.test(
    message,
  );

/**
 * Qisqa, og'zaki aytsa bo'ladigan havola — foydalanuvchi qo'llab-quvvatlashga
 * murojaat qilganda aynan shu nosozlikni nomlay oladi. Xabardan hosil
 * qilinadi, ya'ni bir xil nosozlikni ikki kishi bir xil qo'shimcha bilan
 * aytadi.
 */
const buildReference = (message: string, at: Date): string => {
  let hash = 0;
  for (let i = 0; i < message.length; i += 1) {
    hash = (hash << 5) - hash + message.charCodeAt(i);
    hash |= 0;
  }
  const stamp = at.toISOString().slice(11, 19).replace(/:/g, "");
  const suffix = Math.abs(hash).toString(36).toUpperCase().padStart(4, "0").slice(0, 4);
  return `E-${stamp}-${suffix}`;
};

/**
 * Kutilmagan xatolar, eskirgan build (chunk) xatolari va oflayn holat uchun
 * to'liq ekranli zaxira ko'rinish.
 *
 * Router'ga bog'liq emas: `next/link` yoki `useRouter` o'rniga
 * `window.location` ishlatadi — router'ning o'zi qulagan bo'lsa ham chiziladi.
 *
 * "Keshni tozalash" harakati bor, chunki deploydan keyin eskirgan brauzer/CDN
 * keshi bu yerdagi buzilgan chunk'larning odatiy sababi.
 */
export const AppErrorFallback: React.FC<AppErrorFallbackProps> = ({ error, onReset }) => {
  const { t } = useTranslation();
  const [isOffline, setIsOffline] = useState(false);
  const [copied, setCopied] = useState(false);
  const primaryActionRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setIsOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  // Fokusni tiklash tugmasiga beramiz — foydalanuvchi bu sahifaga o'z
  // xohishi bilan kelmagan, shuning uchun klaviaturadan darhol ishlay olsin.
  useEffect(() => {
    primaryActionRef.current?.focus();
  }, []);

  const message = getErrorMessage(error);
  const stack = getErrorStack(error);
  const chunkError = isChunkLoadError(message);

  const kind: FailureKind = isOffline ? "offline" : chunkError ? "stale-build" : "runtime";

  const occurredAt = useMemo(() => new Date(), []);
  const reference = useMemo(() => buildReference(message, occurredAt), [message, occurredAt]);

  const report = useMemo(
    () =>
      [
        `reference : ${reference}`,
        `code      : ${FAILURE_CODE[kind]}`,
        `time      : ${occurredAt.toISOString()}`,
        `url       : ${typeof window !== "undefined" ? window.location.href : ""}`,
        `agent     : ${typeof navigator !== "undefined" ? navigator.userAgent : ""}`,
        message ? `message   : ${message}` : null,
        stack ? `\n${stack}` : null,
      ]
        .filter(Boolean)
        .join("\n"),
    [reference, kind, occurredAt, message, stack],
  );

  const copyReport = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(report);
    } catch {
      // Clipboard API http:// da yoki ruxsatsiz mavjud emas.
      const field = document.createElement("textarea");
      field.value = report;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }, [report]);

  const retry = () => {
    if (onReset && !chunkError && !isOffline) {
      onReset();
    } else {
      window.location.reload();
    }
  };

  const goHome = () => {
    window.location.href = "/";
  };

  const title = isOffline
    ? t("error.offlineTitle")
    : chunkError
      ? t("error.staleTitle")
      : t("error.title");
  const description = isOffline
    ? t("error.offlineDescription")
    : chunkError
      ? t("error.staleDescription")
      : t("error.description");

  // Eskirgan build'da keshni tozalash — oxirgi chora emas, aynan yechim,
  // shuning uchun u izohdan chiqib "yangilash" yoniga ko'tariladi.
  const cacheIsLikelyFix = chunkError && !isOffline;

  // Sariq — "tuzatsa bo'ladi, hozir harakat qiling". Oflayn uchun kulrang:
  // u tarmoqning muammosi, ilovadagi nosozlik emas.
  const railColor = isOffline ? "#5f7082" : "#F4B043";

  return (
    <main className="bg-background flex min-h-screen items-center justify-center px-4 py-10">
      <section
        role="alert"
        aria-live="assertive"
        className="border-border bg-card relative z-10 flex w-full max-w-2xl overflow-hidden rounded-lg border shadow-lg"
      >
        {/* Holat chizig'i — yagona rangli element, butun holatni tashiydi. */}
        <div
          aria-hidden="true"
          className="w-1 shrink-0"
          style={{ backgroundColor: railColor }}
        />

        <div className="min-w-0 flex-1">
          <header className="border-border flex items-center justify-between gap-4 border-b px-6 py-4 sm:px-8">
            <span className="text-foreground font-mono text-sm font-semibold tracking-[0.14em]">
              {t("error.title")}
            </span>
            <span className="text-muted-foreground truncate font-mono text-[11px] tracking-[0.18em] uppercase">
              {reference}
            </span>
          </header>

          <div className="px-6 py-7 sm:px-8 sm:py-9">
            <p
              className="font-mono text-[11px] tracking-[0.22em] uppercase"
              style={{ color: railColor }}
            >
              {FAILURE_CODE[kind]}
            </p>

            <h1 className="text-foreground mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-[28px]">
              {title}
            </h1>

            <p className="text-muted-foreground mt-3 max-w-prose text-[15px] leading-relaxed">
              {description}
            </p>

            {/* Texnik blok — native <details>, ya'ni o'z holatimizsiz ham
                klaviatura va skrin-riderga ochiq. */}
            {(message || stack) && (
              <details className="border-border bg-muted/40 group mt-6 rounded-md border">
                <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors">
                  <span className="flex items-center gap-2">
                    <ChevronRight
                      className="h-3 w-3 shrink-0 transition-transform duration-200 group-open:rotate-90"
                      aria-hidden="true"
                    />
                    {t("error.technicalDetails")}
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.preventDefault();
                      void copyReport();
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        void copyReport();
                      }
                    }}
                    className="border-border bg-card text-muted-foreground hover:border-primary hover:text-primary focus:ring-primary inline-flex shrink-0 items-center gap-1.5 rounded border px-2 py-1 text-[10px] tracking-[0.14em] transition-colors focus:ring-2 focus:ring-offset-1 focus:outline-none"
                  >
                    <Copy className="h-3 w-3" />
                    {copied ? t("error.copied") : t("error.copy")}
                  </span>
                </summary>
                <pre className="border-border text-muted-foreground max-h-56 overflow-auto border-t px-4 py-3 font-mono text-[11px] leading-relaxed">
                  {report}
                </pre>
              </details>
            )}

            {/* Bitta asosiy harakat; qolgani jim turadi, chiqish yo'li hech
                qachon noaniq bo'lmasin. */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                ref={primaryActionRef}
                type="button"
                onClick={retry}
                className="bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-primary inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
              >
                <RefreshCw className="h-4 w-4" />
                {isOffline ? t("error.retry") : t("error.refreshPage")}
              </button>

              {cacheIsLikelyFix && (
                <button
                  type="button"
                  onClick={clearSiteCacheAndReload}
                  className="border-border text-foreground hover:border-primary hover:text-primary focus:ring-primary inline-flex items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                >
                  <Trash2 className="h-4 w-4" />
                  {t("error.clearCache")}
                </button>
              )}

              <button
                type="button"
                onClick={goHome}
                className="border-border text-foreground hover:border-primary hover:text-primary focus:ring-primary inline-flex items-center justify-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
              >
                <Home className="h-4 w-4" />
                {t("error.goHome")}
              </button>
            </div>

            {/* Oxirgi chora, pastga tushirilgan va izohlangan — u keshlangan
                ma'lumotni tashlab yuboradi, shuning uchun yechim bo'lmagan
                holatda "yangilash" bilan bir qatorda turmasligi kerak. */}
            {!isOffline && !cacheIsLikelyFix && (
              <div className="border-border mt-6 border-t pt-5">
                <p className="text-muted-foreground text-[13px] leading-relaxed">
                  {t("error.cacheHint")}
                </p>
                <button
                  type="button"
                  onClick={clearSiteCacheAndReload}
                  className="text-primary focus:ring-primary mt-2 inline-flex items-center gap-2 rounded text-[13px] font-semibold underline-offset-4 transition-colors hover:underline focus:ring-2 focus:ring-offset-2 focus:outline-none"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {t("error.clearCache")}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AppErrorFallback;
