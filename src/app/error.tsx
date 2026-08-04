"use client";

import { useEffect } from "react";
import { useTranslation } from "@/contexts/TranslationContext";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#F4F4F4] p-8 dark:bg-zinc-950">
      <div className="rounded-full bg-red-100 p-4 dark:bg-red-900/30">
        <svg
          className="h-10 w-10 text-red-600 dark:text-red-400"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          />
        </svg>
      </div>
      <div className="text-center">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {t("error.title")}
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("error.description")}</p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-lg bg-[var(--primary,#004953)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:opacity-90"
        >
          {t("error.retry")}
        </button>
        {/*
          Deliberately a plain <a>, not next/link. Next only resets an error boundary when
          the pathname changes (node_modules/next/dist/client/components/error-boundary.js);
          if the error happened on "/", a client-side Link to "/" is a no-op click and the
          user stays stuck on the error screen. A full document reload always recovers.
        */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/"
          className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          {t("error.goHome")}
        </a>
      </div>
    </div>
  );
}
