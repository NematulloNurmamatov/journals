"use client";

import type { ReactNode } from "react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { ArticleData } from "@/types";
import { normalizeArticleTags } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";

interface ArticleInfoProps {
  article: ArticleData;
}

export function ArticleInfo({ article }: ArticleInfoProps) {
  const { t } = useTranslation();

  // Kalit so'zlar endi tilga ajratilgan — nom va annotatsiya kabi ular ham
  // uchala tilda alohida qator bo'lib ko'rsatiladi.
  const tags = normalizeArticleTags(article?.tags);
  const tagsRow = (list: string[]) => (list.length ? list.map((tag) => `#${tag}`).join(", ") : "-");

  const articleDetails: { label: string; value: ReactNode }[] = [
    {
      label: t("applications.articleNameUzbek"),
      value: article?.name?.uz || "-",
    },
    {
      label: t("applications.articleNameRussian"),
      value: article?.name?.ru || "-",
    },
    {
      label: t("applications.articleNameEnglish"),
      value: article?.name?.en || "-",
    },
    {
      label: t("applications.studyField"),
      value: article?.study_fields?.map((field) => field?.name?.uz).join(", ") || "-",
    },
    {
      label: t("applications.language"),
      value: article?.language?.name?.uz || "-",
    },
    {
      label: t("articleCreate.keywordsUzbek"),
      value: tagsRow(tags.uz),
    },
    {
      label: t("articleCreate.keywordsRussian"),
      value: tagsRow(tags.ru),
    },
    {
      label: t("articleCreate.keywordsEnglish"),
      value: tagsRow(tags.en),
    },
    {
      label: t("applications.annotationUzbek"),
      value: article?.annotation?.uz || "-",
    },
    {
      label: t("applications.annotationRussian"),
      value: article?.annotation?.ru || "-",
    },
    {
      label: t("applications.annotationEnglish"),
      value: article?.annotation?.en || "-",
    },
    {
      label: t("applications.usedReferences"),
      value: article?.references?.length ? (
        <div className="space-y-2">
          {article.references.map((reference, index) => (
            <div key={reference.id ?? index} className="leading-relaxed">
              {reference.name?.trim() || "—"}
            </div>
          ))}
        </div>
      ) : (
        "-"
      ),
    },
  ];
  return (
    <div className="space-y-2 md:space-y-4">
      <ProfilePageTitle title={t("applications.articleDetailsTitle")} />
      <div className="overflow-hidden">
        {articleDetails.map((item, index) => (
          <div
            key={index}
            className={`mb-2 flex flex-col md:mb-0 md:flex-row ${index % 2 === 0 ? "bg-brand-foreground" : "bg-brand-foreground md:bg-transparent"}`}
          >
            <div className="text-brand/80 w-full p-2 text-lg font-normal md:w-1/3 md:px-4 md:py-3">
              {item.label}
            </div>
            <div className="text-brand border-brand-50 w-full border-t p-2 font-semibold tracking-wide md:w-2/3 md:border-t-0 md:border-l md:px-4 md:py-3">
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
