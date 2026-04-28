"use client";

import { ArrowRightIcon } from "lucide-react";
import { SectionHeader, Skeleton } from "@/components/shared";
import { useNewsList } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { NewsListCard } from "../../news/NewsListCard";

const HOME_LIMIT = 4;

export function NewsSection() {
  const journalId = useAppSelector(getJournalId);
  const { data, isLoading } = useNewsList(journalId || undefined, {
    page: 1,
    page_size: HOME_LIMIT,
  });

  const items = (data?.data?.items || []).slice(0, HOME_LIMIT);

  if (!isLoading && items.length === 0) return null;

  return (
    <section>
      <SectionHeader
        title="Yangiliklar"
        buttonText="Barcha yangiliklar"
        rightIcon={<ArrowRightIcon size={20} />}
        href="/news"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: HOME_LIMIT }).map((_, i) => (
              <Skeleton key={i} className="h-45 w-full" />
            ))
          : items.map((item) => <NewsListCard key={item.id} item={item} />)}
      </div>
    </section>
  );
}
