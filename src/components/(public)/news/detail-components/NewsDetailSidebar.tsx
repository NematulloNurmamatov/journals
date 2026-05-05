"use client";

import { Newspaper } from "lucide-react";
import type { News } from "@/types";
import { RelatedNewsCard } from "./RelatedNewsCard";
import { useTranslation } from "@/contexts/TranslationContext";

interface Props {
  related: News[];
}

export function NewsDetailSidebar({ related }: Props) {
  const { t } = useTranslation();
  if (related.length === 0) return null;

  return (
    <aside className="order-2 w-full shrink-0 lg:order-1 lg:w-[340px]">
      <div className="sticky top-24">
        <div className="mb-3 flex items-center gap-2">
          <Newspaper className="text-brand h-4 w-4 dark:text-teal-400" />
          <h2 className="font-ibm-sans text-sm font-bold tracking-wider text-zinc-700 uppercase dark:text-zinc-200">
            {t("news.detail.relatedNews")}
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          {related.map((item) => (
            <RelatedNewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </aside>
  );
}
