"use client";

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import { shortDateFormat } from "@/utils/dateFormats";
import { ArticleAccess } from "@/constants/enums";
import type { Article } from "@/types";
import { Icon } from "@/components/ui";

/** One article in the pro home grid: identifiers on top, meta and actions at the bottom. */
export function ProArticleCard({ article }: { article: Article }) {
  const { t, locale } = useTranslation();
  const [showAnnotation, setShowAnnotation] = React.useState(false);

  const title = article.name ? getLocalizedContent(article.name, locale) : "-";
  const annotation = article.annotation ? getLocalizedContent(article.annotation, locale) : "";
  const isOpenAccess = article.access_type === ArticleAccess.OPEN;
  const coAuthors = (article.co_authors ?? [])
    .map((author) => author.full_name)
    .filter(Boolean)
    .join(", ");

  return (
    <article className="bg-pro-layer hover:border-pro-action/25 flex flex-col rounded-lg border border-zinc-200/80 p-5 transition-colors duration-500 ease-out motion-reduce:transition-none dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-start justify-between gap-2">
        {/* Label and value carry different colours per the spec, so each line is split. */}
        <div className="font-ibm-sans min-w-0 space-y-1 text-[16px] leading-5.5">
          {article.roi && (
            <p className="truncate">
              <span className="text-pro-text-primary">ROI: </span>
              <span className="text-pro-text-secondary">{article.roi}</span>
            </p>
          )}
          {article.doi && (
            <p className="truncate">
              <span className="text-pro-text-primary">DOI: </span>
              <span className="text-pro-text-secondary">{article.doi}</span>
            </p>
          )}
          {coAuthors && (
            <p className="truncate">
              <span className="text-pro-text-primary">{t("pro.articles.coAuthors")}: </span>
              <span className="text-pro-text-secondary">{coAuthors}</span>
            </p>
          )}
        </div>

        {/* Colour comes from the class, because Icon paints the glyph with currentColor. */}
        <Icon
          name={isOpenAccess ? "unlock" : "lock"}
          size={24}
          className={isOpenAccess ? "mt-0.5 text-emerald-600" : "mt-0.5 text-red-500"}
        />
      </div>

      <Link
        href={`/articles/${article.id}`}
        className="font-ibm-sans text-pro-action mt-3 line-clamp-3 text-[20px] leading-7 font-normal hover:underline"
      >
        {title}
      </Link>

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-zinc-100 pt-3 text-xs text-zinc-500 dark:border-zinc-800">
          {article.publication_date && (
            <span className="flex items-center gap-1.5 text-sm">
              <Icon name="calendar" size={24} className="text-black" />
              {shortDateFormat(article.publication_date)}
            </span>
          )}
          {article.language?.name && (
            <span className="flex items-center gap-1.5 text-sm">
              <Icon name="earth" size={24} />
              {getLocalizedContent(article.language.name, locale)}
            </span>
          )}
          <span className="flex items-center gap-1.5 text-sm">
            <Icon name="eye" size={24} className="text-black" />
            {article.views_count ?? 0}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowAnnotation((open) => !open)}
            disabled={!annotation}
            className="font-ibm-sans text-pro-text-secondary hover:text-pro-action flex items-center gap-1 text-[14px] leading-4.5 tracking-[0.16px] transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            {t("pro.articles.annotation")}
            <ChevronDown
              size={14}
              className={cn("transition-transform", showAnnotation && "rotate-180")}
            />
          </button>

          {article.content_file && (
            <Link
              href={`/articles/${article.id}`}
              className="font-ibm-sans text-pro-action flex items-center gap-1.5 text-[16px] leading-4.5 tracking-[0.16px] hover:underline"
            >
              {t("pro.articles.viewPdf")}
              <Icon name="file-text" size={20} />
            </Link>
          )}
        </div>

        {showAnnotation && annotation && (
          <p className="font-ibm-sans mt-3 line-clamp-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {annotation}
          </p>
        )}
      </div>
    </article>
  );
}
