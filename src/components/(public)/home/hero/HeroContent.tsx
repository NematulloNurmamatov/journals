"use client";

import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";

export function HeroContent() {
  const { data: journalResponse, isLoading } = useJournalDetail();
  const { locale, t } = useTranslation();

  const journalData = journalResponse?.data?.journal;

  const journalName = journalData?.name
    ? getLocalizedContent(journalData.name, locale).toUpperCase()
    : "-";

  const publisherName = journalData?.publisher?.name;

  return (
    <div className="flex flex-col items-start justify-center gap-2 p-8 text-center">
      <h1 className="font-ibm-sans text-brand lg:text-brand-foreground text-lg font-normal sm:text-2xl md:text-[32px] md:leading-10">
        {isLoading ? "..." : journalName}
      </h1>
      {publisherName && (
        <p className="font-ibm-sans text-brand lg:text-brand-foreground text-sm font-normal sm:text-base md:text-xl">
          {t("journal.info.publisherLabel")} {publisherName}
        </p>
      )}
    </div>
  );
}
