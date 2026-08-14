"use client";

/**
 * Ataylab o'z-o'ziga yetarli: inline uslublar, tarjimasiz, umumiy komponentsiz.
 *
 * `global-error` root layout qulagandan keyin uning o'rniga chiziladi — ya'ni
 * `TranslationContext` ham, tema provayderi ham mavjud emas. `AppErrorFallback`
 * bu yerda `useTranslation` ustida yiqilardi, shuning uchun qolgan xato
 * sahifalaridan farqli o'laroq bu fayl o'z ko'rinishini saqlab qoladi.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  console.error("Global error:", error);

  return (
    <html lang="uz">
      <body>
        <div
          style={{
            display: "flex",
            minHeight: "100vh",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            padding: "32px",
            fontFamily: "system-ui, sans-serif",
            backgroundColor: "#F4F4F4",
          }}
        >
          <div
            style={{
              padding: "16px",
              borderRadius: "50%",
              backgroundColor: "#FEE2E2",
            }}
          >
            <svg
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="#DC2626"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
              />
            </svg>
          </div>
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 600, color: "#18181B" }}>
              Xatolik yuz berdi
            </h2>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#71717A" }}>
              Kutilmagan xatolik yuz berdi. Iltimos, qayta urinib ko&apos;ring.
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button
              onClick={reset}
              style={{
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 500,
                color: "#fff",
                backgroundColor: "#004953",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Qayta urinish
            </button>
            {/*
              Deliberately a plain <a>, not next/link. global-error replaces the root layout
              after the app shell itself has crashed, so the router may be unusable — a full
              document reload is the reliable way out. Client-side navigation is not.
            */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 500,
                color: "#3F3F46",
                backgroundColor: "#fff",
                border: "1px solid #D4D4D8",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Bosh sahifa
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
