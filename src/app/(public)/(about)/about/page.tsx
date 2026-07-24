"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { getLocalizedContent } from "@/utils/formatters";

export default function AboutPage() {
  const { t, locale } = useTranslation();
  const { data: journalResponse, isLoading } = useJournalDetail();
  const journal = journalResponse?.data?.journal;

  const description = getLocalizedContent(
    journal?.description,
    locale,
    t("journal.description.p1"),
  );

  return (
    <section className="space-y-5">
      <h1 className="font-ibm-sans text-primary text-2xl font-semibold">
        {t("header.nav.aboutJournal")}
      </h1>

      <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8">
        {isLoading ? (
          <div className="space-y-3">
            <div className="h-4 w-full animate-pulse rounded bg-zinc-200" />
            <div className="h-4 w-11/12 animate-pulse rounded bg-zinc-200" />
            <div className="h-4 w-10/12 animate-pulse rounded bg-zinc-200" />
            <div className="h-4 w-9/12 animate-pulse rounded bg-zinc-200" />
          </div>
        ) : (
          <div
            className="font-ibm-sans journal-description-content wrap-break-words space-y-4 text-base font-normal text-zinc-700"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
      </div>
    </section>
  );
}
