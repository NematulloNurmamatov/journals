"use client";

import React from "react";
import { Star, Lock, Unlock, Calendar, Eye } from "lucide-react";
import { Article } from "@/types";
import { ArticleAccess } from "@/constants/enums";
import { useTranslation } from "@/contexts/TranslationContext";

interface DetailHeaderProps {
  article: Article;
  date: string;
}

export const DetailHeader: React.FC<DetailHeaderProps> = ({ article, date }) => {
  const { t } = useTranslation();
  const isOpen = article.access_type === ArticleAccess.OPEN;

  const iconClass = "h-3.5 w-3.5 sm:h-5 sm:w-5 md:h-6 md:w-6";
  const valueClass = "text-[11px] font-bold sm:text-sm md:text-base";
  const labelClass = "text-[9px] uppercase text-gray-300 sm:text-xs md:text-sm";

  return (
    <div className="relative z-30 py-3 text-white sm:py-6">
      <div className="container mx-auto px-2 md:px-4 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-3 sm:gap-x-10 sm:gap-y-4 md:gap-x-14">
            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                {isOpen ? (
                  <Unlock className={`${iconClass} text-emerald-300`} />
                ) : (
                  <Lock className={`${iconClass} text-rose-300`} />
                )}
                <span className={`${valueClass} ${isOpen ? "text-emerald-300" : "text-rose-300"}`}>
                  {isOpen ? t("articles.accessOptions.open") : t("articles.accessOptions.closed")}
                </span>
              </div>
              <span className={labelClass}>{t("articles.detail.articleType")}</span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Calendar className={`${iconClass} text-gray-300`} />
                <span className={`${valueClass} text-gray-300`}>{date}</span>
              </div>
              <span className={labelClass}>{t("articles.detail.createdDate")}</span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Eye className={`${iconClass} text-sky-300`} />
                <span className={`${valueClass} text-sky-300`}>{article.views_count}</span>
              </div>
              <span className={labelClass}>{t("articles.detail.viewsCount")}</span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Star className={`${iconClass} fill-amber-400 text-amber-400`} />
                <span className={`${valueClass} text-amber-300`}>
                  {article.rating_avg.toFixed(1)}
                </span>
              </div>
              <span className={labelClass}>{t("articles.detail.rating")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
