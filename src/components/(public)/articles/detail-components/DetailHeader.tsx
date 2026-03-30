"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Article } from "@/types";
import { ArticleAccess } from "@/constants/enums";
import { useTranslation } from "@/contexts/TranslationContext";

interface DetailHeaderProps {
  article: Article;
  date: string;
  lockIcon: any;
  calendarIcon: any;
  eyeIcon: any;
}

export const DetailHeader: React.FC<DetailHeaderProps> = ({
  article,
  date,
  lockIcon,
  calendarIcon,
  eyeIcon,
}) => {
  const { t } = useTranslation();

  return (
    <div className="relative z-30 pt-4 pb-12 text-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-6 sm:gap-x-12 sm:gap-y-4">
            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Image
                  src={lockIcon}
                  alt=""
                  width={18}
                  height={18}
                  className="brightness-200 sm:h-[20px] sm:w-[20px]"
                />
                <span className="text-xs font-bold sm:text-sm">
                  {article.access_type === ArticleAccess.OPEN
                    ? t("articles.accessOptions.open")
                    : t("articles.accessOptions.closed")}
                </span>
              </div>
              <span className="text-[10px] tracking-widest text-zinc-300 uppercase sm:text-[11px]">
                {t("articles.detail.articleType")}:
              </span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold sm:gap-2 sm:text-sm">
                <Image
                  src={calendarIcon}
                  alt=""
                  width={18}
                  height={18}
                  className="brightness-200 sm:h-[20px] sm:w-[20px]"
                />
                <span>{date}</span>
              </div>
              <span className="text-[10px] tracking-widest text-zinc-300 uppercase sm:text-[11px]">
                {t("articles.detail.createdDate")}:
              </span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold sm:gap-2 sm:text-sm">
                <Image
                  src={eyeIcon}
                  alt=""
                  width={18}
                  height={18}
                  className="brightness-200 sm:h-[20px] sm:w-[20px]"
                />
                <span>{article.views_count}</span>
              </div>
              <span className="text-[10px] tracking-widest text-zinc-300 uppercase sm:text-[11px]">
                {t("articles.detail.viewsCount")}:
              </span>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold sm:gap-2 sm:text-sm">
                <Star className="h-4 w-4 fill-zinc-100 text-zinc-100 sm:h-5 sm:w-5" />
                <span>{article.rating_avg.toFixed(1)}</span>
              </div>
              <span className="text-[10px] tracking-widest text-zinc-300 uppercase sm:text-[11px]">
                {t("articles.detail.rating")}:
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
