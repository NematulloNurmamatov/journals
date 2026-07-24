"use client";

import { useTranslation } from "@/contexts/TranslationContext";

export default function AuthorGuidelinesPage() {
  const { t } = useTranslation();
  return (
    <h1 className="font-ibm-sans text-primary text-2xl font-semibold">
      {t("header.nav.authorGuide")}
    </h1>
  );
}
