"use client";

import { Calendar } from "lucide-react";
import { ImagePreview } from "@/components/shared";

interface Props {
  title: string;
  date: string;
  image?: string | null;
  body: string;
}

export function NewsDetailContent({ title, date, image, body }: Props) {
  return (
    <main className="order-1 grow lg:order-2">
      <article className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 sm:aspect-21/9 dark:bg-zinc-800">
          <ImagePreview src={image} alt={title} />
        </div>

        <div className="p-5 sm:p-7 md:p-9 lg:p-10">
          <h1 className="font-ibm-sans text-brand mb-3 text-xl leading-snug font-bold sm:text-2xl md:text-[28px] md:leading-tight dark:text-teal-400">
            {title}
          </h1>

          <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-zinc-100 pb-4 text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-[13px]">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
          </div>

          <div
            className="news-content font-ibm-sans prose prose-zinc dark:prose-invert max-w-none text-[15px] leading-[26px] text-zinc-700 sm:text-[16px] sm:leading-[28px] dark:text-zinc-300"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </div>
      </article>
    </main>
  );
}
