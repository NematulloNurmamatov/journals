"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { ManuscriptRules } from "@/components/(public)/home/journal/journal-tabs/ManuscriptRules";

export default function AuthorGuidelinesPage() {
  const { t } = useTranslation();
  const { data: journalResponse } = useJournalDetail();
  const journal = journalResponse?.data?.journal;

  return (
    <section className="space-y-5">
      <h1 className="font-ibm-sans text-primary text-2xl font-semibold">
        {t("header.nav.authorGuide")}
      </h1>

      <ManuscriptRules journal={journal} />
    </section>
  );
}
