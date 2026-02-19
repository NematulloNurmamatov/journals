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
    <article className="bg-white p-5">
      <div className="flex flex-col gap-3">
        {/* Title */}
        <Link href={`/articles/${article.id}`}>
          <h3 className="font-ibm-sans font-bold text-[20px] leading-[26px] text-[#054C54] dark:text-emerald-400 cursor-pointer hover:underline decoration-[1.5px] underline-offset-4">
            {title}
          </h3>
        </Link>

        <div className="flex flex-col gap-1.5 ">
          {/* ROI */}
          <div className="text-[14px] leading-tight flex items-center gap-1">
            <span className="font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-tight">ROI:</span>
            {article.roi ? (
              <a
                href={article.roi.startsWith('http') ? article.roi : `https://doi.org/${article.roi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 dark:text-zinc-400 hover:text-blue-500 hover:underline transition-colors"
              >
                {article.roi}
              </a>
            ) : (
              <span className="text-zinc-500 dark:text-zinc-400">-</span>
            )}
          </div>

          {/* Authors */}
          <div className="text-[14px] leading-tight flex items-center gap-1 mb-2">
            <span className="font-bold text-zinc-800 dark:text-zinc-200">Hammualliflar:</span>
            <span className="text-zinc-500 dark:text-zinc-400">{authors || "Ma'lumot mavjud emas"}</span>
          </div>

          {/* Bottom Meta Row */}
          <div className="flex flex-wrap items-center gap-x-10 gap-y-2">
            {/* Date */}
            <div className="flex items-center gap-2 text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={calendar} alt="" width={18} height={18} className="dark:invert dark:opacity-70" />
              <span>{date}</span>
            </div>

            {/* Language */}
            <div className="flex items-center gap-2 text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={globe} alt="" width={18} height={18} className="dark:invert dark:opacity-70" />
              <span>{languageName}</span>
            </div>

            {/* Views */}
            <div className="flex items-center gap-2 text-[14px] text-zinc-600 dark:text-zinc-400">
              <Image src={eye} alt="" width={18} height={18} className="dark:invert dark:opacity-70" />
              <span>{article.views_count}</span>
            </div>

            {/* Status */}
            <ArticleStatusBadge isOpen={article.access_type === ArticleAccess.OPEN} />

            {/* Anotatsiya Toggle */}
            <button
              type="button"
              onClick={handleAnnotatsiyaToggle}
              className="flex items-center gap-1.5 text-[14px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors font-medium ml-2"
            >
              Anotatsiya
              <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", isAnnotatsiyaOpen && "rotate-180")} />
            </button>

            {/* File Button */}
            <div className='flex-1 flex items-center justify-end'>
              {article.content_file && (
                <button
                  type="button"
                  onClick={article.access_type === ArticleAccess.OPEN ? onFaylniKorishClick : undefined}
                  disabled={article.access_type !== ArticleAccess.OPEN}
                  className={cn(
                    "flex items-center gap-2 text-sm",
                    article.access_type === ArticleAccess.OPEN
                      ? "cursor-pointer text-brand hover:opacity-80"
                      : "opacity-0"
                  )}
                >
                  <span>Faylni ko'rish</span>
                  <Image
                    src={fileText}
                    alt=""
                    width={20}
                    height={20}
                    className={cn(article.access_type !== ArticleAccess.OPEN && "opacity-50")}
                  />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Annotation Dropdown */}
        <div className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isAnnotatsiyaOpen ? "max-h-[1000px] opacity-100 mt-2" : "max-h-0 opacity-0"
        )}>
          <div className="p-5 bg-[#F9FBFC] dark:bg-zinc-800/50 rounded-lg border border-[#E9EFF2] dark:border-zinc-800 text-[14px] text-zinc-600 dark:text-zinc-400 leading-relaxed shadow-inner">
            <h4 className="font-bold text-[#054C54] dark:text-emerald-400 mb-2 uppercase text-[12px] tracking-wider">Anotatsiya:</h4>
            <div className="whitespace-pre-wrap">{annotation || "Annotatsiya mavjud emas."}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

