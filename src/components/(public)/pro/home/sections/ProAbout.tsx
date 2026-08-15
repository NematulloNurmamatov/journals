"use client";

import { Quote } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import type { JournalDetail } from "@/types";

/**
 * The journal's own description, presented as the annotation card of the pro design.
 * Study fields double as the keyword line — they are the closest thing the API has to the
 * journal's subject keywords.
 */
export function ProAbout({ journal }: { journal?: JournalDetail }) {
  const { t, locale } = useTranslation();

  const description = journal?.description ? getLocalizedContent(journal.description, locale) : "";
  const keywords = (journal?.study_fields ?? [])
    .map((field) => getLocalizedContent(field.name, locale))
    .filter(Boolean)
    .join(", ");

  if (!description) {
    return null;
  }

  return (
    <section className="bg-pro-bg py-12 lg:py-16 dark:bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="bg-pro-layer mx-auto max-w-4xl rounded-2xl px-6 py-10 text-center shadow-sm lg:px-12 dark:bg-zinc-900">
          <h2 className="font-ibm-sans-condensed text-pro-action text-xl font-semibold lg:text-2xl dark:text-zinc-100">
            {t("pro.about.title")}
          </h2>

          {/*
            The description is rich text from the journal's editor (Quill markup), not a
            plain string — rendered the same way as the classic `JournalDescription`, with
            the shared `journal-description-content` styling hook.
          */}
          <div
            className="font-ibm-sans journal-description-content wrap-break-words mt-5 space-y-4 text-sm leading-relaxed text-zinc-600 lg:text-base dark:text-zinc-300"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          {keywords && (
            <p className="font-ibm-sans mt-6 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {t("pro.about.keywords")}: <span className="font-normal">{keywords}</span>
            </p>
          )}

          <Quote className="mx-auto mt-6 h-6 w-6 text-amber-500" />
        </div>
      </div>
    </section>
  );
}
