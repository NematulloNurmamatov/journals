"use client";

import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { GLOBAL_JOURNAL_ID } from "@/constants";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";

export function HeroContent() {
  const { data: journalResponse, isLoading } = useJournalDetail(GLOBAL_JOURNAL_ID);
  const { locale } = useTranslation();

  const journalData = journalResponse?.data;

  const journalName = journalData?.name
    ? getLocalizedContent(journalData.name, locale).toUpperCase()
    : "-";

  const publisherName = journalData?.publisher?.name || "-";

  return (
    <>
      <h1 className="font-ibm-sans text-brand-foreground text-lg font-normal sm:text-2xl md:text-[32px] md:leading-10">
        {isLoading ? "..." : journalName}
      </h1>
      <p className="font-ibm-sans text-brand-foreground text-sm font-normal sm:text-base md:text-xl">
        Nashriyot: {publisherName}
      </p>
    </>
  );
}
