'use client';

import Image, { StaticImageData } from 'next/image';
import star from '@/assets/image/icon/star-fill.svg';
import avatarnul from '@/assets/image/img/user-3-fill.svg';
import calendar from '@/assets/image/icon/calendar.svg';

export interface ReviewCardProps {
  userName: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl: string | StaticImageData | null;
}

export function ReviewCard({
  userName,
  rating,
  date,
  text,
  avatarUrl,
}: ReviewCardProps) {
  return (
    <article className="mb-3 sm:mb-4">
      <div className="bg-white dark:bg-zinc-800 p-3 sm:p-5 border border-zinc-200/50 dark:border-zinc-700/50">
        <div className="gap-3 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 mb-1">
            <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center overflow-hidden">
              {avatarUrl ? (
                <Image src={avatarUrl} alt={userName} width={48} height={48} className="object-cover" />
              ) : (
                <Image src={avatarnul} alt={userName} className="object-cover" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start sm:items-center justify-between gap-2 flex-wrap">
                <p className="font-ibm-sans font-normal text-[16px] sm:text-[20px] leading-[22px] sm:leading-[28px] tracking-normal text-primary dark:text-primary">
                  {userName}
                </p>
                <p className="font-ibm-sans font-normal text-[12px] sm:text-[14px] leading-[18px] tracking-[0.16px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1 shrink-0">
                  <Image src={calendar} alt={userName} width={14} height={14} className="sm:w-4 sm:h-4" />
                  {date}
                </p>
              </div>
              <div className="font-ibm-sans font-semibold text-[13px] sm:text-[16px] leading-[20px] sm:leading-[22px] tracking-normal text-[#161616] dark:text-zinc-100 flex items-center gap-1">
                <Image src={star} alt={userName} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#161616] dark:fill-zinc-100" />
                {rating}
              </div>
            </div>
          </div>

          <p className="font-ibm-sans font-normal text-[14px] sm:text-[16px] md:text-[18px] leading-[22px] sm:leading-[25px] md:leading-[28px] tracking-normal text-zinc-500 dark:text-zinc-400 mt-2">
            {text}
          </p>
        </div>
      </div>
    </article>
  );
}
