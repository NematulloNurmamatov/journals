"use client";

import React from "react";
import { StudyField } from "@/types";
import { getLocalizedContent } from "@/utils/formatters";
import { useTranslation } from "@/contexts/TranslationContext";
import { Tag } from "@/components/ui/Tag";
import { SectionHeader } from "@/components/shared";

interface DetailTagsProps {
  studyFields: StudyField[] | null;
  locale: string;
}

export const DetailStudyFields: React.FC<DetailTagsProps> = ({ studyFields, locale }) => {
  const { t } = useTranslation();

  if (studyFields?.length === 0) {
    return null;
  }
  return (
    <section>
      <SectionHeader title={t("articles.detail.studyFields")} />
      <div className="flex flex-wrap gap-2">
        {(studyFields || []).map((field: StudyField) => (
          <Tag key={field.id}>{getLocalizedContent(field.name, locale)}</Tag>
        ))}
      </div>
    </section>
  );
};
