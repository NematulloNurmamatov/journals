"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useArticles } from "@/lib/api/hooks";
import { Skeleton } from "@/components/shared";
import { ProArticleCard } from "./ProArticleCard";

const ARTICLES_ON_HOME = 9;

/** "Maqolalar" — the journal's most recent articles, three to a row. */
export function ProArticles({ journalId }: { journalId?: number }) {
  const { t } = useTranslation();
  const { data, isLoading } = useArticles({
    journal: journalId,
    page: 1,
    page_size: ARTICLES_ON_HOME,
    sort: "-publication_date",
  });

  const articles = data?.data?.items ?? [];

  return (
    <section className="bg-pro-bg py-12 lg:py-16 dark:bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-ibm-sans text-pro-primary text-[24px] leading-8 font-normal lg:text-[32px] lg:leading-10">
            {t("pro.articles.title")}
          </h2>
          <Link
            href="/articles"
            className="font-ibm-sans text-pro-action flex items-center gap-1 text-base font-medium underline-offset-4 hover:underline"
          >
            {t("pro.articles.viewAll")}
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-56 w-full" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <p className="font-ibm-sans bg-pro-layer rounded-lg p-8 text-center text-sm text-zinc-500 dark:bg-zinc-900">
            {t("pro.articles.empty")}
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ProArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
