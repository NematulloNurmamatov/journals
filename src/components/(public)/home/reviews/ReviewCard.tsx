"use client";

import Image, { StaticImageData } from "next/image";
import star from "@/assets/image/icon/star-fill.svg";
import avatarnul from "@/assets/image/img/user-3-fill.svg";
import calendar from "@/assets/image/icon/calendar.svg";

import { useTranslation } from "@/contexts/TranslationContext";

export interface ReviewCardProps {
  userName: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl: string | StaticImageData | null;
  isOwner?: boolean;
  onDelete?: () => void;
  isDeleting?: boolean;
}

export function ReviewCard({
  userName,
  rating,
  date,
  text,
  avatarUrl,
  isOwner,
  onDelete,
  isDeleting,
}: ReviewCardProps) {
  const { t } = useTranslation();

  return (
    <article className="mb-3 sm:mb-4">
      <div className="border border-zinc-200/50 bg-white p-3 sm:p-5 dark:border-zinc-700/50 dark:bg-zinc-800">
        <div className="gap-3 sm:gap-4">
          <div className="mb-1 flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden bg-zinc-200 sm:h-12 sm:w-12 dark:bg-zinc-700">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={userName}
                  width={48}
                  height={48}
                  className="object-cover"
                />
              ) : (
                <Image src={avatarnul} alt={userName} className="object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2 sm:items-center">
                <p className="font-ibm-sans text-primary dark:text-primary text-[16px] leading-[22px] font-normal tracking-normal sm:text-[20px] sm:leading-[28px]">
                  {userName}
                </p>
                <p className="font-ibm-sans flex shrink-0 items-center gap-1 text-[12px] leading-[18px] font-normal tracking-[0.16px] text-zinc-500 sm:text-[14px] dark:text-zinc-400">
                  <Image
                    src={calendar}
                    alt={userName}
                    width={14}
                    height={14}
                    className="sm:h-4 sm:w-4"
                  />
                  {date}
                </p>
              </div>
              <div className="font-ibm-sans flex items-center gap-1 text-[13px] leading-[20px] font-semibold tracking-normal text-[#161616] sm:text-[16px] sm:leading-[22px] dark:text-zinc-100">
                <Image
                  src={star}
                  alt={userName}
                  className="h-3.5 w-3.5 fill-[#161616] sm:h-4 sm:w-4 dark:fill-zinc-100"
                />
                {rating}
              </div>
            </div>
          </div>

          <p className="font-ibm-sans mt-2 text-[14px] leading-[22px] font-normal tracking-normal text-zinc-500 sm:text-[16px] sm:leading-[25px] md:text-[18px] md:leading-[28px] dark:text-zinc-400">
            {text}
          </p>

          {isOwner && onDelete && (
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={onDelete}
                disabled={isDeleting}
                className="font-ibm-sans text-base font-normal text-red-400 underline transition-colors hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting ? t("articles.reviews.deleting") : t("common.delete")}
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
