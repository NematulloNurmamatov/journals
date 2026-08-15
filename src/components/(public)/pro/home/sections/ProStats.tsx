"use client";

import Image, { type StaticImageData } from "next/image";
import articlesImage from "@/assets/image/img/jamimaqolalar.png";
import authorsImage from "@/assets/image/img/faolmualliflar.png";
import editionsImage from "@/assets/image/img/nashrsonlari.png";
import ratingImage from "@/assets/image/img/reytinglar.png";
import { useTranslation } from "@/contexts/TranslationContext";
import { useArticles, useAuthorListQuery, useEditions } from "@/lib/api/hooks";
import type { JournalDetail } from "@/types";

const compact = (value: number, locale: string) =>
  new Intl.NumberFormat(locale === "uz" ? "uz-UZ" : locale, {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

interface StatItem {
  image: StaticImageData;
  value: string;
  label: string;
  hint?: string;
}

/**
 * The four headline numbers, each above its illustration.
 *
 * Every value is read from an API the site already calls — the article, author and edition
 * totals come from the list endpoints' `total`, the rating straight off the journal record.
 */
export function ProStats({ journal }: { journal?: JournalDetail }) {
  const { t, locale } = useTranslation();

  const { data: articlesResponse } = useArticles({
    journal: journal?.id,
    page: 1,
    page_size: 1,
  });
  const { pagination: authorPagination } = useAuthorListQuery({
    journal_id: journal?.id,
    page: 1,
    page_size: 1,
  });
  const { data: editionsResponse } = useEditions(journal?.id, { page: 1, page_size: 1 });

  const items: StatItem[] = [
    {
      image: articlesImage,
      value: compact(articlesResponse?.data?.total ?? 0, locale),
      label: t("pro.stats.articles"),
    },
    {
      image: authorsImage,
      value: compact(authorPagination.total ?? 0, locale),
      label: t("pro.stats.authors"),
    },
    {
      image: editionsImage,
      value: compact(editionsResponse?.data?.total ?? 0, locale),
      label: t("pro.stats.editions"),
    },
    {
      image: ratingImage,
      value: journal?.rating_avg ? journal.rating_avg.toFixed(1) : "0.0",
      label: t("pro.stats.rating"),
      hint: journal?.rating_count ? `(${journal.rating_count})` : undefined,
    },
  ];

  return (
    <section className="bg-pro-layer py-10 lg:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {items.map(({ image, value, label, hint }) => (
            <div key={label} className="flex flex-col items-center gap-3 text-center">
              <Image src={image} alt="" width={90} height={90} className="h-22.5 w-22.5" />

              <p className="font-ibm-sans text-pro-action text-[28px] leading-9 font-semibold lg:text-[32px] lg:leading-10">
                {value}
                {hint && <span className="ml-1 text-[16px] font-normal text-zinc-400">{hint}</span>}
              </p>

              <p className="font-ibm-sans text-pro-text-secondary text-center text-[16px] leading-6 lg:text-[20px] lg:leading-7">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
