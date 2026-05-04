"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { EmptyState, ImagePreview, Skeleton } from "@/components/shared";
import { useNewsDetail, useNewsList } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import { fullDateFormat } from "@/utils/dateFormats";
import { RelatedNewsCard } from "./detail-components";
import { News } from "@/types";

const RELATED_LIMIT = 6;

function Shell({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-zinc-50 py-6 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/news"
          className="hover:text-brand mb-6 inline-flex items-center gap-2 text-sm font-medium text-zinc-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("news.detail.backLink")}
        </Link>
        {children}
      </div>
    </div>
  );
}

export function NewsDetail() {
  const params = useParams<{ id: string }>();
  const newsId = Number(params?.id);
  const journalId = useAppSelector(getJournalId);
  const { locale, t } = useTranslation();

  const [heroOut, setHeroOut] = useState(false);
  const heroRef = useCallback((el: HTMLDivElement | null) => {
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setHeroOut(!entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
      threshold: 0,
    });
    observer.observe(el);
  }, []);

  const { data, isLoading, isError } = useNewsDetail(newsId || undefined);
  const { data: listData } = useNewsList(journalId || undefined, {
    page: 1,
    page_size: RELATED_LIMIT + 1,
  });

  if (isLoading) {
    return (
      <Shell>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="aspect-16/9 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </Shell>
    );
  }

  const news = data?.data;
  if (isError || !news) {
    return (
      <Shell>
        <EmptyState
          title={t("news.detail.notFoundTitle")}
          description={t("news.detail.notFoundDesc")}
          className="border border-zinc-100 bg-white"
        />
      </Shell>
    );
  }

  const title = getLocalizedContent(news.title, locale);
  const body = getLocalizedContent(news.body, locale);
  const date = fullDateFormat(news.created_at);
  const related = (listData?.data?.items || [])
    .filter((n: News) => n.id !== newsId)
    .slice(0, RELATED_LIMIT);

  return (
    <Shell>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px] lg:gap-8">
        <article className="min-w-0 bg-white p-5 sm:p-7 md:p-8">
          <div
            ref={heroRef}
            className="relative -mx-5 -mt-5 mb-6 aspect-video w-auto overflow-hidden border-b border-zinc-200 bg-zinc-100 sm:-mx-7 sm:-mt-7 md:-mx-8 md:-mt-8"
          >
            <ImagePreview src={news.image} alt={title} />
          </div>

          <div
            className={`sticky top-14 z-30 -mx-5 mb-6 flex items-start gap-4 bg-white px-5 py-3 before:pointer-events-none before:absolute before:-top-12 before:right-0 before:left-0 before:h-12 before:bg-zinc-50 before:transition-opacity before:duration-200 before:content-[''] sm:-mx-7 sm:gap-6 sm:px-7 sm:py-4 md:top-32 md:-mx-8 md:px-8 md:before:-top-32 md:before:h-32 lg:top-40 lg:before:-top-40 lg:before:h-40 ${
              heroOut ? "before:opacity-100" : "before:opacity-0"
            }`}
          >
            <div className="min-w-0 flex-1">
              <span className="text-primary mb-3 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-wider uppercase">
                <Calendar className="h-3.5 w-3.5" />
                {date}
              </span>
              <h1 className="font-ibm-sans text-brand text-2xl leading-tight font-bold sm:text-3xl md:text-[34px] md:leading-[1.2]">
                {title}
              </h1>
            </div>

            <div
              aria-hidden={!heroOut}
              className={`shrink-0 self-start border border-zinc-200 bg-white transition-all duration-500 ease-out ${
                heroOut ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
              }`}
            >
              <div className="relative aspect-video w-24 overflow-hidden bg-zinc-100 sm:w-32 md:w-48">
                <ImagePreview src={news.image} alt={title} />
              </div>
            </div>
          </div>

          <div
            className="prose prose-zinc max-w-none text-[15px] leading-[1.75] text-zinc-700 sm:text-base [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg [&_li]:mb-1 [&_ol]:list-inside [&_ol]:list-decimal [&_ol]:space-y-2 [&_p]:mb-4 [&_ul]:list-inside [&_ul]:list-disc [&_ul]:space-y-2"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </article>

        <aside className="space-y-8 lg:sticky lg:top-40 lg:self-start">
          {related.length > 0 && (
            <div className="bg-white p-4">
              <h3 className="font-ibm-sans mb-3 border-b border-zinc-100 pb-3 text-base font-semibold text-zinc-900">
                {t("news.detail.relatedNews")}
              </h3>
              <div className="flex flex-col divide-y divide-zinc-100">
                {related.map((item: News) => (
                  <RelatedNewsCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </Shell>
  );
}
