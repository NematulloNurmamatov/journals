"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useNewsList } from "@/lib/api/hooks";
import { Skeleton } from "@/components/shared";
import { getLocalizedContent } from "@/utils/formatters";
import { shortDateFormat } from "@/utils/dateFormats";

const NEWS_ON_HOME = 4;

/** "Jurnal yangiliklari va e'lonlari" — the latest journal news in two columns. */
export function ProNews({ journalId }: { journalId?: number }) {
  const { t, locale } = useTranslation();
  const { data, isLoading } = useNewsList(journalId, { page: 1, page_size: NEWS_ON_HOME });

  const news = data?.data?.items ?? [];

  if (!isLoading && news.length === 0) {
    return null;
  }

  return (
    <section className="bg-pro-bg py-12 lg:py-16 dark:bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-ibm-sans text-xs font-semibold tracking-widest text-amber-500 uppercase">
              {t("pro.news.label")}
            </p>
            <h2 className="font-ibm-sans-condensed text-pro-action mt-1 text-2xl font-semibold lg:text-3xl dark:text-zinc-100">
              {t("pro.news.title")}
            </h2>
          </div>
          <Link
            href="/news"
            className="font-ibm-sans text-pro-action flex shrink-0 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
          >
            {t("pro.news.viewAll")}
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-28 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-2">
            {news.map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="border-pro-action/70 group block border-l-3 pl-4"
              >
                <p className="font-ibm-sans flex items-center gap-1.5 text-xs text-zinc-500">
                  <Calendar size={13} />
                  {shortDateFormat(item.created_at)}
                </p>
                <h3 className="font-ibm-sans text-pro-action mt-1.5 text-base font-medium group-hover:underline dark:text-zinc-100">
                  {getLocalizedContent(item.title, locale)}
                </h3>
                <p className="font-ibm-sans mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {getLocalizedContent(item.body, locale)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
