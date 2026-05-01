"use client";

import { ArrowRightIcon } from "lucide-react";
import { MostReadArticleCard } from "./MostReadArticleCard";
import { SectionHeader, FilePreviewModal, EmptyState } from "@/components/shared";
import { useArticles } from "@/lib/api/hooks";
import { Article } from "@/types";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { useTranslation } from "@/contexts/TranslationContext";
import { useArticleFilePreview } from "@/components/(public)/articles/hooks/useArticleFilePreview";

interface MostReadArticlesProps {
  journalId?: number;
}

export function MostReadArticles({ journalId: propJournalId }: MostReadArticlesProps) {
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = propJournalId || reduxJournalId;
  const { t } = useTranslation();

  const { handleViewFile, previewModalProps } = useArticleFilePreview();

  const {
    data: response,
    isLoading,
    isError,
  } = useArticles({
    journal: journalId || undefined,
    sort: "-rating_sum",
    page_size: 5,
  });

  const articles = response?.data?.items || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#004953] border-t-transparent" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="font-medium text-red-500">{t("articles.errorLoading")}</p>
      </div>
    );
  }

  return (
    <section className="bg-zinc-100 dark:bg-zinc-900/30">
      <SectionHeader
        title={t("articles.mostReadTitle")}
        buttonText={t("articles.viewAllArticles")}
        href="/articles"
        rightIcon={<ArrowRightIcon size={20} />}
      />
      {articles.length === 0 ? (
        <div className="py-8">
          <EmptyState
            title={t("articles.mostReadEmptyTitle")}
            description={t("articles.mostReadEmptyDesc")}
            className="border-none bg-transparent"
          />
        </div>
      ) : (
        <ul className="flex flex-col gap-5">
          {articles.map((article: Article) => (
            <li key={article.id}>
              <MostReadArticleCard
                article={article}
                onViewFileClick={() => handleViewFile(article)}
              />
            </li>
          ))}
        </ul>
      )}

      <FilePreviewModal {...previewModalProps} />
    </section>
  );
}
