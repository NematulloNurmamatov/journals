"use client";

import { FileText, Clock, Quote } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

export const ArticleStatsGrid = () => {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 md:gap-5">
      {/* Articles Count */}
      <div className="flex items-center gap-2.5 border bg-white p-6">
        <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">{t("dashboard.articleCount")}</p>
        </div>
      </div>

      {/* In Progress */}
      <div className="flex items-center gap-2.5 border bg-white p-6">
        <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
          <Clock className="h-6 w-6" />
        </div>
        <div>
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">{t("dashboard.inProcessArticles")}</p>
        </div>
      </div>

      {/* Citations */}
      <div className="flex items-center gap-2.5 border bg-white p-6">
        <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
          <Quote className="h-6 w-6" />
        </div>
        <div>
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">{t("dashboard.citationCount")}</p>
        </div>
      </div>
    </div>
  );
};
