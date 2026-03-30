"use client";

import { SectionHeader } from "@/components/shared";
import { Tag } from "@/components/ui/Tag";
import { StudyField } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";

interface StudyFieldsProps {
  studyFields: StudyField[];
}

export function StudyFields({ studyFields }: StudyFieldsProps) {
  const { t, locale } = useTranslation();

  if (!studyFields.length) return null;

  // Flatten study fields to include children if they exist
  const allFields = studyFields.reduce((acc: StudyField[], field) => {
    acc.push(field);
    if (field.children && field.children.length > 0) {
      acc.push(...field.children);
    }
    return acc;
  }, []);

  return (
    <section className="pb-4 sm:pb-5">
      <SectionHeader title={t("articles.detail.studyFields")} />
      <div className="flex flex-wrap gap-2 sm:gap-2.5">
        {allFields.map((area) => (
          <Tag key={area.id}>{getLocalizedContent(area.name, locale)}</Tag>
        ))}
      </div>
    </section>
  );
}
