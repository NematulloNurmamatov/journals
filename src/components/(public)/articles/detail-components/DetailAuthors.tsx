"use client";

import React from "react";
import { Author } from "@/types";
import { SectionHeader } from "@/components/shared";
import { useTranslation } from "@/contexts/TranslationContext";

interface DetailAuthorsProps {
  authors: Author[];
}

export const DetailAuthors: React.FC<DetailAuthorsProps> = ({ authors }) => {
  const { t } = useTranslation();

  if (authors?.length === 0) {
    return null;
  }
  return (
    <section>
      <SectionHeader title={t("articles.detail.authors")} />
      <div>
        {(authors || []).map((author: Author) => (
          <div
            key={author.id}
            className="py-0.5 transition-colors hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50"
          >
            <div className="flex items-start gap-1">
              <div className="w-full space-y-0.5 overflow-hidden bg-white p-2 sm:space-y-1 sm:p-2.5 dark:divide-zinc-800 dark:bg-zinc-900">
                <h3 className="font-ibm-sans wrap-break-words cursor-pointer text-[16px] leading-6 font-normal! tracking-normal text-[#054C54] hover:underline sm:text-[20px] sm:leading-[28px] dark:text-emerald-400">
                  {author.full_name}
                </h3>
                <p className="text-base leading-4.5 font-normal! tracking-[0.32px] text-zinc-700 sm:text-[14px] sm:leading-5 dark:text-zinc-500">
                  {author.science_id}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
