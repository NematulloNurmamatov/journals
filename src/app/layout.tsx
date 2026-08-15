import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/providers";
import { DEFAULT_JOURNAL_TYPE, JOURNAL_TYPES, JOURNAL_TYPE_OVERRIDE } from "@/lib/journal-variant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
});

const ibmPlexSansCondensed = IBM_Plex_Sans_Condensed({
  variable: "--font-ibm-plex-sans-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Journal SLIB - Ilmiy jurnallar platformasi",
  description: "Ilmiy maqolalar va jurnallarni boshqarish uchun zamonaviy platforma",
  keywords: ["journal", "ilmiy maqola", "jurnal", "tadqiqot", "nashr"],
  authors: [{ name: "SLIB Team" }],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ibmPlexSans.variable} ${ibmPlexSansCondensed.variable} ${ibmPlexMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var color = localStorage.getItem('primaryColor');
                  if (color && color.startsWith('#')) {
                    document.documentElement.style.setProperty('--primary', color);
                  }
                } catch (e) {}

                // Design variant, applied before first paint so a pro journal does not
                // flash classic tokens. Read from the config journal.service.ts cached on
                // the last visit; JournalTypeTheme corrects it once the live config lands.
                try {
                  var type = ${JSON.stringify(JOURNAL_TYPE_OVERRIDE ?? null)};
                  if (!type) {
                    var saved = localStorage.getItem('journal_config');
                    var parsed = saved ? JSON.parse(saved) : null;
                    type = parsed && parsed.data && parsed.data.conf
                      ? parsed.data.conf.type
                      : null;
                  }
                  document.documentElement.dataset.journalType =
                    ${JSON.stringify(JOURNAL_TYPES)}.indexOf(type) !== -1
                      ? type
                      : ${JSON.stringify(DEFAULT_JOURNAL_TYPE)};
                } catch (e) {}
              })();
            `,
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
