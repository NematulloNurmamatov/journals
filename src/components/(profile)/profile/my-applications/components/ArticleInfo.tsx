"use client";

import type { ReactNode } from "react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { ArticleData } from "@/types";

interface ArticleInfoProps {
  article: ArticleData;
}

export function ArticleInfo({ article }: ArticleInfoProps) {
  const articleDetails: { label: string; value: ReactNode }[] = [
    {
      label: "Maqola nomi (Uzbek)",
      value: article?.name?.uz || "-",
    },
    {
      label: "Maqola nomi (Russian)",
      value: article?.name?.ru || "-",
    },
    {
      label: "Maqola nomi (English)",
      value: article?.name?.en || "-",
    },
    {
      label: "Fan yunalishi",
      value: article?.study_fields?.map((field) => field?.name?.uz).join(", ") || "-",
    },
    {
      label: "Tili",
      value: article?.language?.name?.uz || "-",
    },
    {
      label: "Kalit so'zlar",
      value: article?.tags?.join(", ") || "-",
    },
    {
      label: "Maqola annotatsiyasi (Uzbek)",
      value: article?.annotation?.uz || "-",
    },
    {
      label: "Maqola annotatsiyasi (Russian)",
      value: article?.annotation?.ru || "-",
    },
    {
      label: "Maqola annotatsiyasi (English)",
      value: article?.annotation?.en || "-",
    },
    {
      label: "Foydalanilgan adabiyotlar",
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
      <ProfilePageTitle title="Maqola ma'lumotlari" />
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
