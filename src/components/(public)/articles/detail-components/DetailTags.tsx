"use client";

import React from "react";
import { Tag } from "@/components/ui/Tag";
import { SectionHeader } from "@/components/shared";

import { useTranslation } from "@/contexts/TranslationContext";
import { getTagsByLanguage, type ArticleTagsType } from "@/utils";

interface DetailTagsProps {
  tags: ArticleTagsType | null;
}

export const DetailTags: React.FC<DetailTagsProps> = ({ tags }) => {
  const { t, locale } = useTranslation();
  const visibleTags = getTagsByLanguage(tags, locale);

  // Teglari yo'q maqolada bo'sh sarlavha osilib qolmasin.
  if (visibleTags.length === 0) {
    return null;
  }

  return (
    <section>
      <SectionHeader title={t("articles.detail.tags")} />
      <div className="flex flex-wrap gap-2">
        {visibleTags.map((tag, index) => (
          <Tag key={`${tag}-${index}`}>#{tag}</Tag>
        ))}
      </div>
    </section>
  );
};
