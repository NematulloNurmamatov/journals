"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import type { News } from "@/types";
import { buildImageUrl } from "../utils";

export function RelatedNewsCard({ item }: { item: News }) {
  const { locale, t } = useTranslation();
  const title = getLocalizedContent(item.title, locale);
  const imageUrl = buildImageUrl(item.image);

  return (
    <Link
      href={`/news/${item.id}`}
      className="group flex items-start gap-3 p-2 transition-colors hover:bg-zinc-50"
    >
      <div className="relative h-16 w-20 shrink-0 overflow-hidden border border-zinc-200 bg-zinc-100">
        {imageUrl ? (
          <Image src={imageUrl} alt={title} fill className="object-cover" sizes="80px" />
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-ibm-sans group-hover:text-primary line-clamp-3 text-[13px] leading-4.25 font-semibold text-zinc-800 transition-colors">
          {title}
        </h3>
        <span className="mt-1.5 inline-block text-[11px] text-zinc-500">{t("news.title")}</span>
      </div>
    </Link>
  );
}
