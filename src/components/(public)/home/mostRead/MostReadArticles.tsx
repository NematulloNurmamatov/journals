'use client';

import { MostReadArticleCard } from './MostReadArticleCard';
import { SectionHeader } from '@/components/shared';
import { PlusIcon } from 'lucide-react';
import { useArticles } from '@/lib/api/hooks';
import { Article } from '@/types';

interface MostReadArticlesProps {
  journalId?: number;
}

export function MostReadArticles({ journalId }: MostReadArticlesProps) {
  const { data: response, isLoading, isError } = useArticles({
    journal: journalId,
    sort: '-rating_sum',
    page_size: 5,
  });

  const articles = response?.data?.items || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="animate-spin w-8 h-8 border-4 border-[#004953] border-t-transparent rounded-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-10">
        <p className="text-red-500 font-medium">Ma&apos;lumot yuklashda xatolik yuz berdi</p>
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
