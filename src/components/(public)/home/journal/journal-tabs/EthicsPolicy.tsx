"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { JournalDetail } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";

interface EthicsPolicyProps {
  journal?: JournalDetail;
}

export function EthicsPolicy({ journal }: EthicsPolicyProps) {
  const { locale } = useTranslation();
  const rules = getLocalizedContent(journal?.rule, locale);

  return (
    <div className="bg-brand-foreground border border-zinc-100 p-4 sm:p-6 lg:p-8">
      {rules ? (
        <div
          className="journal-rules-content font-ibm-sans wrap-break-words"
          dangerouslySetInnerHTML={{ __html: rules }}
        />
      ) : null}
    </div>
  );
}
