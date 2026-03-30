"use client";

import React from "react";
import { Reference } from "@/types";
import { SectionHeader } from "@/components/shared";
import { useTranslation } from "@/contexts/TranslationContext";

interface DetailReferencesProps {
  references: Reference[] | null;
}

export const DetailReferences: React.FC<DetailReferencesProps> = ({ references }) => {
  const { t } = useTranslation();

  return (
    <section>
      <SectionHeader title={t("articles.detail.references")} />
      <div className="bg-white p-2.5 dark:bg-zinc-900">
        <ol className="list-none space-y-1 pl-0">
          {(references || []).map((ref: Reference, index: number) => (
            <li key={ref.id} className="flex gap-4">
              <span className="font-ibm-sans text-gray-foreground shrink-0 pt-0.5 text-lg font-normal tabular-nums">
                {index + 1}.
              </span>
              <p className="font-ibm-sans text-primary-foreground min-w-0 flex-1 text-[20px] leading-[28px] font-normal tracking-normal">
                {ref.name}
              </p>
            </li>
          ))}
          {!references?.length && (
            <p className="font-ibm-sans text-zinc-400 italic dark:text-zinc-500">
              {t("common.noData")}
            </p>
          )}
        </ol>
      </div>
    </section>
  );
};
