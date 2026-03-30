"use client";

import React from "react";
import { Tag } from "@/components/ui/Tag";
import { SectionHeader } from "@/components/shared";

import { useTranslation } from "@/contexts/TranslationContext";

interface DetailTagsProps {
  tags: string[] | null;
}

export const DetailTags: React.FC<DetailTagsProps> = ({ tags }) => {
  const { t } = useTranslation();

  if (tags?.length === 0) {
    return null;
  }
  return (
    <section>
      <SectionHeader title={t("articles.detail.tags")} />
      <div className="flex flex-wrap gap-2">
        {(tags || []).map((tag: string) => (
          <Tag key={tag}>#{tag}</Tag>
        ))}
      </div>
    </section>
  );
};
