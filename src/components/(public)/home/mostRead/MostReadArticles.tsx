"use client";

import { MostReadArticleCard } from "./MostReadArticleCard";
import { SectionHeader } from "@/components/shared";
import { PlusIcon } from "lucide-react";
import { useArticles } from "@/lib/api/hooks";
import { useAuth } from "@/contexts/AuthContext";
import { Article } from "@/types";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";

interface MostReadArticlesProps {
  journalId?: number;
}

export function MostReadArticles({ journalId: propJournalId }: MostReadArticlesProps) {
  const reduxJournalId = useAppSelector(getJournalId);
  const journalId = propJournalId || reduxJournalId;
  const { isAuthenticated, openLoginModal } = useAuth();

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
        <p className="font-medium text-red-500">Ma&apos;lumot yuklashda xatolik yuz berdi</p>
      </div>
    );
  }

  if (articles.length === 0) {
    return null;
  }

  return (
    <section className="bg-zinc-100 dark:bg-zinc-900/30">
      <SectionHeader
        title="Eng ko'p o'qilgan maqolalar"
        buttonText="Maqola yuborish"
        href={isAuthenticated ? "/article-create" : undefined}
        onButtonClick={!isAuthenticated ? () => openLoginModal() : undefined}
        rightIcon={<PlusIcon size={20} />}
      />
      <ul className="flex flex-col gap-5">
        {articles.map((article: Article) => (
          <li key={article.id}>
            <MostReadArticleCard article={article} />
          </li>
        ))}
      </ul>
    </section>
  );
}
