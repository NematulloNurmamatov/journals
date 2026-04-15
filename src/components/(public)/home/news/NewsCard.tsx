"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import calendarIcon from "@/assets/image/icon/calendar.svg";
import eyeIcon from "@/assets/image/icon/eye.svg";

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  views: number;
  image: StaticImageData | string;
  href?: string;
}

export interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const content = (
    <div className="flex w-full">
      <Image
        src={item.image}
        alt={item.title}
        width={200}
        height={168}
        className="!h-[130px] !w-[120px] shrink-0 !object-cover sm:!h-[150px] sm:!w-[160px] md:!h-[168px] md:!w-[200px]"
      />
      <div className="flex min-w-0 flex-col justify-between gap-1.5 p-2 sm:gap-2 sm:p-2.5">
        <div>
          <h3 className="font-ibm-sans text-brand dark:text-primary mb-0.5 line-clamp-2 text-[15px] leading-[22px] font-normal tracking-normal sm:text-[17px] sm:leading-[25px] md:text-[20px] md:leading-[28px]">
            {item.title}
          </h3>
          <p className="font-ibm-sans line-clamp-2 text-[13px] leading-[18px] font-normal tracking-normal text-zinc-500 sm:text-[15px] sm:leading-[20px] md:text-[16px] md:leading-[22px] dark:text-zinc-400">
            {item.description}
          </p>
        </div>
        <div className="flex items-center gap-2 pt-1 text-[12px] text-zinc-500 sm:gap-4 sm:text-[14px] dark:text-zinc-400">
          <span className="inline-flex items-center gap-1 sm:gap-1.5">
            <Image
              src={calendarIcon}
              alt=""
              width={15}
              height={15}
              className="sm:h-[18px] sm:w-[18px]"
            />
            {item.date}
          </span>
          <span className="inline-flex items-center gap-1 sm:gap-1.5">
            <Image
              src={eyeIcon}
              alt=""
              width={15}
              height={15}
              className="sm:h-[18px] sm:w-[18px]"
            />
            {item.views}
          </span>
        </div>
      </div>
    </div>
  );

  const href = item.href ?? "#";

  return (
    <article className="overflow-hidden bg-white transition-colors hover:bg-zinc-50 dark:bg-zinc-800/40 dark:hover:bg-zinc-800/60">
      <Link href={href} className="block">
        {content}
      </Link>
    </article>
  );
}
