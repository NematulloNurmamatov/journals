"use client";

import { useTranslation } from "@/contexts/TranslationContext";

export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <h1 className="font-ibm-sans text-primary text-2xl font-semibold">
      {t("header.nav.aboutJournal")}
    </h1>
  );
}
