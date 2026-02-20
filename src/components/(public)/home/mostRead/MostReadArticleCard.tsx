import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import eye from '@/assets/image/icon/eye.svg';
import calendar from '@/assets/image/icon/calendar.svg';
import globe from '@/assets/image/icon/earth-line.svg';
import fileText from '@/assets/image/icon/file-text-line.svg';
import { ArticleStatusBadge } from '../ArticleStatusBadge';
import { Article } from '@/types';
import { ArticleAccess } from '@/constants/enums';
import { useTranslation } from '@/contexts/TranslationContext';
import { fullDateFormat } from '@/utils/dateFormats';
import { getLanguageLabel } from '@/constants/enums';
import { getLocalizedContent } from '@/utils/formatters';
import Link from 'next/link';
import { cn } from '@/utils';

export interface MostReadArticleCardProps {
  article: Article;
  onAnnotatsiyaClick?: () => void;
  onFaylniKorishClick?: () => void;
}

export function MostReadArticleCard({
  article,
  onAnnotatsiyaClick,
  onFaylniKorishClick,
}: MostReadArticleCardProps) {
  const { locale } = useTranslation();
  const [isAnnotatsiyaOpen, setIsAnnotatsiyaOpen] = useState(false);

  const title = getLocalizedContent(article.name, locale);
  const authors = article.co_authors.map(a => a.full_name).join(', ');
  const date = fullDateFormat(article.publication_date);
  const languageName = getLanguageLabel(article.language_id);
  const annotation = getLocalizedContent(article.annotation, locale);

  const handleAnnotatsiyaToggle = () => {
    setIsAnnotatsiyaOpen(!isAnnotatsiyaOpen);
    if (onAnnotatsiyaClick) onAnnotatsiyaClick();
  };

  return (
    <article className="bg-white dark:bg-zinc-900 p-3 sm:p-5 border border-zinc-100 dark:border-zinc-800">
      <div className="flex flex-col gap-2.5 sm:gap-3">
        {/* Title */}
        <Link href={`/articles/${article.id}`}>
          <h3 className="font-ibm-sans font-bold text-[15px] sm:text-[18px] md:text-[20px] leading-tight sm:leading-[26px] text-[#054C54] dark:text-emerald-400 cursor-pointer hover:underline decoration-[1.5px] underline-offset-4 line-clamp-2 md:line-clamp-none">
            {title}
          </h3>
        </Link>

        <div className="flex flex-col gap-1.5 min-w-0">
          {/* ROI */}
          <div className="text-[12px] sm:text-[14px] leading-tight flex items-start gap-1 flex-wrap">
            <span className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-tight shrink-0">ROI:</span>
            {article.roi ? (
              <a
                href={article.roi.startsWith('http') ? article.roi : `https://doi.org/${article.roi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-blue-500 hover:underline transition-colors break-all"
              >
                {article.roi}
              </a>
            ) : (
              <span className="text-zinc-500 dark:text-zinc-400">-</span>
            )}
          </div>

          {/* Authors */}
          <div className="text-[12px] sm:text-[14px] leading-tight flex items-start gap-1 mb-1 sm:mb-2 flex-wrap min-w-0">
            <span className="font-bold text-zinc-800 dark:text-zinc-200 shrink-0">Hammualliflar:</span>
            <span className="text-zinc-500 dark:text-zinc-400 break-words min-w-0">{authors || "Ma'lumot mavjud emas"}</span>
          </div>

          {/* Bottom Meta Row */}
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-6 md:gap-x-10 gap-y-2.5">
            {/* Date */}
            <div className="flex items-center gap-1 sm:gap-2 text-[12px] sm:text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={calendar} alt="" width={14} height={14} className="dark:invert dark:opacity-70 shrink-0 sm:w-[18px] sm:h-[18px]" />
              <span className="whitespace-nowrap">{date}</span>
            </div>

            {/* Language */}
            <div className="flex items-center gap-1 sm:gap-2 text-[12px] sm:text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={globe} alt="" width={14} height={14} className="dark:invert dark:opacity-70 shrink-0 sm:w-[18px] sm:h-[18px]" />
              <span className="whitespace-nowrap">{languageName}</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-1 sm:gap-2 text-[12px] sm:text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={eye} alt="" width={14} height={14} className="dark:invert dark:opacity-70 shrink-0 sm:w-[18px] sm:h-[18px]" />
              <span className="whitespace-nowrap">{article.views_count}</span>
            </div>

            {/* Status */}
            <div className="shrink-0 scale-90 origin-left sm:scale-100">
              <ArticleStatusBadge isOpen={article.access_type === ArticleAccess.OPEN} />
            </div>

            {/* Anotatsiya Toggle */}
            <button
              type="button"
              onClick={handleAnnotatsiyaToggle}
              className="flex items-center gap-1 text-[12px] sm:text-[14px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors font-medium"
            >
              Anotatsiya
              <ChevronDown className={cn("w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200", isAnnotatsiyaOpen && "rotate-180")} />
            </button>

            {/* File Button */}
            {article.content_file && article.access_type === ArticleAccess.OPEN && (
              <div className="w-full xs:w-auto flex items-center xs:ml-auto">
                <button
                  type="button"
                  onClick={onFaylniKorishClick}
                  className="flex items-center gap-1.5 text-[12px] sm:text-sm text-brand hover:opacity-80 transition-colors font-medium"
                >
                  <span className="whitespace-nowrap">Faylni ko'rish</span>
                  <Image
                    src={fileText}
                    alt=""
                    width={16}
                    height={16}
                    className="sm:w-5 sm:h-5"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Annotation Dropdown */}
        <div className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isAnnotatsiyaOpen ? "max-h-[1000px] opacity-100 mt-1 sm:mt-2" : "max-h-0 opacity-0"
        )}>
          <div className="p-2 sm:p-4 bg-[#F9FBFC] dark:bg-zinc-800/50 rounded-lg border border-[#E9EFF2] dark:border-zinc-800 text-[12px] sm:text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed shadow-inner">
            <h4 className="font-bold text-[#054C54] dark:text-emerald-400 mb-1.5 uppercase text-[10px] sm:text-[12px] tracking-wider">Anotatsiya:</h4>
            <div className="whitespace-pre-wrap">{annotation || "Annotatsiya mavjud emas."}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

