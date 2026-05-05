"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { Star } from "lucide-react";
import avatarnul from "@/assets/image/img/user-3-fill.svg";
import calendar from "@/assets/image/icon/calendar.svg";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasOverflow = text.length > 40;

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
                <p className="font-ibm-sans text-brand text-[16px] leading-5.5 font-normal tracking-normal sm:text-[20px] sm:leading-7">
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

          <p className="font-ibm-sans mt-2 mb-4 line-clamp-1 text-[14px] leading-5.5 font-normal tracking-normal text-zinc-500 sm:text-[16px] sm:leading-6.25 md:text-[18px] md:leading-7">
            {text}
          </p>

          {hasOverflow && (
            <div className="absolute bottom-4 left-5 mt-3 flex justify-end">
              <button
                onClick={() => setIsModalOpen(true)}
                className="font-ibm-sans text-[12px] font-normal text-zinc-400 transition-colors hover:text-blue-500 sm:text-[13px]"
              >
                {t("common.readMore")}
              </button>
            </div>
          )}

          {!hasOverflow && <div />}

          {isOwner && onDelete && (
            <div className="absolute right-4 bottom-4 mt-3 flex justify-end">
              <button
                type="button"
                onClick={onDelete}
                disabled={isDeleting}
                className="font-ibm-sans text-sm font-normal text-red-400 underline transition-colors hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isDeleting ? t("articles.reviews.deleting") : t("common.delete")}
              </button>
            </div>
          )}

          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogContent className="rounded-none p-4 sm:max-w-2xl sm:p-6">
              <DialogHeader className="mb-4">
                <DialogTitle className="flex items-center gap-3">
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
                  <div className="flex flex-col items-start gap-1">
                    <span className="font-ibm-sans text-brand text-[16px] leading-5 font-normal sm:text-[18px]">
                      {formatUserName(userName)}
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="font-ibm-sans text-brand flex items-center gap-1 text-[13px] font-semibold sm:text-[14px]">
                        <Star className="fill-brand stroke-brand h-3.5 w-3.5" strokeWidth={1.5} />
                        {rating}
                      </div>
                      <span className="font-ibm-sans flex items-center gap-1 text-[12px] font-normal text-zinc-500">
                        <Image src={calendar} alt="date" width={12} height={12} />
                        {date}
                      </span>
                    </div>
                  </div>
                </DialogTitle>
              </DialogHeader>
              <div className="max-h-[60vh] overflow-y-auto">
                <p className="font-ibm-sans text-[15px] leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-300">
                  {text}
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </article>
  );
}
