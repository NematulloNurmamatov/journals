"use client";

import Image, { StaticImageData } from "next/image";
import { Star } from "lucide-react";
import avatarnul from "@/assets/image/img/user-3-fill.svg";
import calendar from "@/assets/image/icon/calendar.svg";

import { useTranslation } from "@/contexts/TranslationContext";

export interface ReviewCardProps {
  userName: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl?: string | StaticImageData | null;
  isOwner?: boolean;
  onDelete?: () => void;
  isDeleting?: boolean;
}

function formatUserName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length < 2) return fullName;
  const lastName = parts[0];
  const firstInitial = parts[1][0];
  return `${firstInitial}.${lastName}`;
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
    <article className="relative mb-3 sm:mb-4">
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
                  {formatUserName(userName)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="font-ibm-sans text-brand flex items-center gap-1 text-[13px] leading-5 font-semibold tracking-normal sm:text-[16px] sm:leading-5.5">
                  <Star
                    className="fill-brand stroke-brand h-3.5 w-3.5 sm:h-4 sm:w-4"
                    strokeWidth={1.5}
                  />
                  {rating}
                </div>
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
            </div>
          </div>

          <p className="font-ibm-sans mt-2 line-clamp-1 text-[14px] leading-[22px] font-normal tracking-normal text-zinc-500 sm:text-[16px] sm:leading-[25px] md:text-[18px] md:leading-[28px] dark:text-zinc-400">
            {text}
          </p>

          {isOwner && onDelete && (
            <div className="absolute right-4 bottom-4 mt-3 flex justify-end">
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
