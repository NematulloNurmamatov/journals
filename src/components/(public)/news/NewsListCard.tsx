"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Eye } from "lucide-react";
import type { News } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import { fullDateFormat } from "@/utils/dateFormats";
import { buildImageUrl, stripHtml } from "./utils";

export function NewsListCard({ item }: { item: News }) {
  const { locale } = useTranslation();
  const title = getLocalizedContent(item.title, locale);
  const description = stripHtml(getLocalizedContent(item.body, locale));
  const date = fullDateFormat(item.created_at);
  const href = `/news/${item.id}`;
  const imageUrl = buildImageUrl(item.image);

  return (
    <article className="group hover:border-primary/40 relative overflow-hidden border border-zinc-200 bg-white transition-colors duration-300">
      <Link href={href} className="flex h-full w-full">
        <div className="relative h-32.5 w-30 shrink-0 overflow-hidden border border-zinc-100 bg-zinc-100 sm:h-40 sm:w-42.5 md:h-45 md:w-52.5">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              sizes="(min-width: 768px) 210px, (min-width: 640px) 170px, 120px"
              className="object-cover"
            />
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-3 sm:p-4">
          <div>
            <h3 className="font-ibm-sans text-brand group-hover:text-primary mb-1 line-clamp-2 text-[15px] leading-snug font-semibold transition-colors sm:text-[17px] md:text-[19px]">
              {title}
            </h3>
            <p className="font-ibm-sans line-clamp-2 text-[12px] leading-snug text-zinc-500 sm:text-[13px] md:text-[14px]">
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-2 text-[11px] text-zinc-500 sm:text-[12px]">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />0
              </span>
            </div>
            <ArrowUpRight className="group-hover:text-primary h-4 w-4 text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </article>
  );
}
