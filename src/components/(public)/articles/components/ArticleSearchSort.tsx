"use client";

import React from "react";
import { Search, ChevronDown } from "lucide-react";
import { ArticleSortField } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";

interface ArticleSearchSortProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  sort: ArticleSortField | undefined;
  setSort: (val: ArticleSortField) => void;
}

export const ArticleSearchSort: React.FC<ArticleSearchSortProps> = ({
  searchQuery,
  setSearchQuery,
  sort,
  setSort,
}) => {
  const { t } = useTranslation();

  const sortOptions: { value: ArticleSortField; label: string }[] = [
    { value: "-publication_date", label: t("articles.sortOptions.date") },
    { value: "-views_count", label: t("articles.sortOptions.views") },
    { value: "-rating_sum", label: t("articles.sortOptions.rating") },
  ];

  const activeLabel = sortOptions.find((op) => op.value === sort)?.label || sortOptions[0].label;

  return (
    <div className="mb-2.5 flex flex-col items-center justify-between gap-4 bg-white p-4 md:flex-row">
      <div className="relative w-full md:w-120">
        <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder={t("articles.searchPlaceholder")}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bg-brand/5 focus:ring-brand/50 text-brand w-full border-none py-2.5 pr-4 pl-10 text-base outline-none focus:ring-1"
        />
      </div>

      <div className="text-brand flex items-center gap-2 self-end text-base md:self-auto">
        <span className="font-ibm-sans">{t("articles.sort")}:</span>
        <div className="group/sort relative">
          <button className="text-brand bg-brand-foreground hover:bg-brand/5 flex cursor-pointer items-center gap-2 border px-4 py-2 font-medium transition-colors">
            {activeLabel}
            <ChevronDown className="h-4 w-4 transition-transform group-hover/sort:rotate-180" />
          </button>
          <div className="invisible absolute top-full right-0 z-50 mt-1 min-w-60 overflow-hidden border border-zinc-200 bg-white opacity-0 shadow-xl transition-all group-hover/sort:visible group-hover/sort:opacity-100 dark:border-zinc-800 dark:bg-zinc-900">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSort(option.value)}
                className="hover:bg-brand/5 w-full cursor-pointer px-4 py-2.5 text-left text-sm transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
