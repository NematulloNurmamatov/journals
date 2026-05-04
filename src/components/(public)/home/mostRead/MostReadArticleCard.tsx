import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import eye from "@/assets/image/icon/eye.svg";
import calendar from "@/assets/image/icon/calendar.svg";
import globe from "@/assets/image/icon/earth-line.svg";
import fileText from "@/assets/image/icon/file-text-line.svg";
import { ArticleStatusBadge } from "../ArticleStatusBadge";
import { Article } from "@/types";
import { ArticleAccess } from "@/constants/enums";
import { useTranslation } from "@/contexts/TranslationContext";
import { fullDateFormat } from "@/utils/dateFormats";
import { getLanguageLabel } from "@/constants/enums";
import { getLocalizedContent } from "@/utils/formatters";
import Link from "next/link";
import { cn } from "@/utils";

export interface MostReadArticleCardProps {
  article: Article;
  onAnnotatsiyaClick?: () => void;
  onViewFileClick?: () => void;
}

export function MostReadArticleCard({
  article,
  onAnnotatsiyaClick,
  onViewFileClick,
}: MostReadArticleCardProps) {
  const { locale, t } = useTranslation();
  const [isAnnotatsiyaOpen, setIsAnnotatsiyaOpen] = useState(false);

  const title = getLocalizedContent(article.name, locale);
  const authors = article.co_authors.map((a) => a.full_name).join(", ");
  const date = fullDateFormat(article.publication_date);
  const languageName = getLanguageLabel(article.language_id);
  const annotation = getLocalizedContent(article.annotation, locale);

  const handleAnnotatsiyaToggle = () => {
    setIsAnnotatsiyaOpen(!isAnnotatsiyaOpen);
    if (onAnnotatsiyaClick) onAnnotatsiyaClick();
  };

  return (
    <article className="border border-zinc-100 bg-white p-3 sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-2.5 sm:gap-3">
        {/* Title */}
        <Link href={`/articles/${article.id}`}>
          <h3 className="font-ibm-sans line-clamp-2 cursor-pointer text-[15px] leading-tight font-bold text-[#054C54] decoration-[1.5px] underline-offset-4 hover:underline sm:text-[18px] sm:leading-6.5 md:line-clamp-none md:text-[20px] dark:text-emerald-400">
            {title}
          </h3>
        </Link>

        <div className="flex min-w-0 flex-col gap-1.5">
          {/* ROI */}
          <div className="flex flex-wrap items-start gap-1 text-[12px] leading-tight sm:text-[14px]">
            <span className="shrink-0 font-bold tracking-tight text-zinc-800 uppercase dark:text-zinc-200">
              ROI:
            </span>
            {article.roi ? (
              <a
                href={
                  article.roi.startsWith("http") ? article.roi : `https://doi.org/${article.roi}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-zinc-500 transition-colors hover:text-blue-500 hover:underline dark:text-zinc-400"
              >
                {article.roi}
              </a>
            ) : (
              <span className="text-zinc-500 dark:text-zinc-400">-</span>
            )}
          </div>

          {/* Authors */}
          <div className="mb-1 flex min-w-0 flex-wrap items-start gap-1 text-[12px] leading-tight sm:mb-2 sm:text-[14px]">
            <span className="shrink-0 font-bold text-zinc-800 dark:text-zinc-200">
              {t("articles.detail.authors")}:
            </span>
            <span className="wrap-break-words min-w-0 text-zinc-500 dark:text-zinc-400">
              {authors || t("common.noData")}
            </span>
          </div>

          {/* Bottom Meta Row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 sm:gap-x-6 md:gap-x-8">
            {/* Date */}
            <div className="flex items-center gap-1 text-[12px] text-zinc-600 sm:gap-2 sm:text-[14px] dark:text-zinc-400">
              <Image
                src={calendar}
                alt=""
                width={14}
                height={14}
                className="shrink-0 sm:h-4.5 sm:w-4.5 dark:opacity-70 dark:invert"
              />
              <span className="whitespace-nowrap">{date}</span>
            </div>

            {/* Language */}
            <div className="flex items-center gap-1 text-[12px] text-zinc-600 sm:gap-2 sm:text-[14px] dark:text-zinc-400">
              <Image
                src={globe}
                alt=""
                width={14}
                height={14}
                className="shrink-0 sm:h-4.5 sm:w-4.5 dark:opacity-70 dark:invert"
              />
              <span className="whitespace-nowrap">{languageName}</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-1 text-[12px] text-zinc-600 sm:gap-2 sm:text-[14px] dark:text-zinc-400">
              <Image
                src={eye}
                alt=""
                width={14}
                height={14}
                className="shrink-0 sm:h-4.5 sm:w-4.5 dark:opacity-70 dark:invert"
              />
              <span className="whitespace-nowrap">{article.views_count}</span>
            </div>

            {/* Status */}
            <div className="shrink-0 origin-left scale-90 sm:scale-100">
              <ArticleStatusBadge isOpen={article.access_type === ArticleAccess.OPEN} />
            </div>

            {/* Anotatsiya Toggle */}
            <button
              type="button"
              onClick={handleAnnotatsiyaToggle}
              className="flex items-center gap-1 text-[12px] font-medium text-zinc-600 transition-colors hover:text-zinc-900 sm:text-[14px] dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              {t("articles.detail.annotation")}
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200 sm:h-4 sm:w-4",
                  isAnnotatsiyaOpen && "rotate-180",
                )}
              />
            </button>

            {/* File Button */}
            {article.content_file && article.access_type === ArticleAccess.OPEN && (
              <div className="xs:w-auto xs:ml-auto flex items-center">
                <button
                  type="button"
                  onClick={onViewFileClick}
                  className="text-brand flex items-center gap-1.5 text-[12px] font-medium transition-colors hover:opacity-80 sm:text-sm"
                >
                  <span className="whitespace-nowrap">{t("articles.detail.viewFile")}</span>
                  <Image src={fileText} alt="" width={16} height={16} className="sm:h-5 sm:w-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Annotation Dropdown */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isAnnotatsiyaOpen ? "mt-1 max-h-250 opacity-100 sm:mt-2" : "max-h-0 opacity-0",
          )}
        >
          <div className="rounded-lg border border-[#E9EFF2] bg-[#F9FBFC] p-2 text-[12px] leading-relaxed text-zinc-600 shadow-inner sm:p-4 sm:text-[14px] dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-400">
            <h4 className="mb-1.5 text-[10px] font-bold tracking-wider text-[#054C54] uppercase sm:text-[12px] dark:text-emerald-400">
              {t("articles.detail.annotation")}:
            </h4>
            <div
              className="journal-description-content prose prose-sm dark:prose-invert max-w-none text-[12px] leading-relaxed text-zinc-600 sm:text-[14px] dark:text-zinc-400"
              dangerouslySetInnerHTML={{ __html: annotation || t("articles.detail.noAnnotation") }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
