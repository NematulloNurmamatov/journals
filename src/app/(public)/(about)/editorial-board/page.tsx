"use client";

import { useTranslation } from "@/contexts/TranslationContext";

export default function EditorialBoardPage() {
  const { t } = useTranslation();
  return (
    <h1 className="font-ibm-sans text-primary text-2xl font-semibold">
      {t("header.nav.editorialBoard")}
    </h1>
  );
}
