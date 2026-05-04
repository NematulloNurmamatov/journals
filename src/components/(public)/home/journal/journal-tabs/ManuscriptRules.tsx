"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";

interface ManuscriptRulesProps {
  journal?: JournalDetail;
}

export function ManuscriptRules({ journal }: ManuscriptRulesProps) {
  const { locale, t } = useTranslation();
  const rules = getLocalizedContent(journal?.rule, locale);

  return (
    <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="font-ibm-sans text-brand mb-6 text-lg font-normal sm:mb-8 sm:text-xl lg:text-2xl dark:text-emerald-400">
        {t("journal.tabs.manuscript_rules_title")}
      </h1>

      {rules ? (
        <div
          className="journal-rules-content font-ibm-sans wrap-break-words"
          dangerouslySetInnerHTML={{ __html: rules }}
        />
      ) : null}
    </div>
  );
}
