'use client';

import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import calendarIcon from '@/assets/image/icon/calendar.svg';
import eyeIcon from '@/assets/image/icon/eye.svg';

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
    <div className='flex w-full'>
      <Image
        src={item.image}
        alt={item.title}
        className="!object-cover !w-[120px] !h-[130px] sm:!w-[160px] sm:!h-[150px] md:!w-[200px] md:!h-[168px] shrink-0"
      />
      <div className="flex flex-col justify-between gap-1.5 sm:gap-2 p-2 sm:p-2.5 min-w-0">
        <div>
          <h3 className="font-ibm-sans font-normal mb-0.5 text-[15px] sm:text-[17px] md:text-[20px] leading-[22px] sm:leading-[25px] md:leading-[28px] tracking-normal text-brand dark:text-primary line-clamp-2">
            {item.title}
          </h3>
          <p className="font-ibm-sans font-normal text-[13px] sm:text-[15px] md:text-[16px] leading-[18px] sm:leading-[20px] md:leading-[22px] tracking-normal text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-4 pt-1 text-[12px] sm:text-[14px] text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1 sm:gap-1.5">
            <Image src={calendarIcon} alt="" width={15} height={15} className="sm:w-[18px] sm:h-[18px]" />
            {item.date}
          </span>
          <span className="inline-flex items-center gap-1 sm:gap-1.5">
            <Image src={eyeIcon} alt="" width={15} height={15} className="sm:w-[18px] sm:h-[18px]" />
            {item.views}
          </span>
        </div>
      </div>
    </div>
  );

  const href = item.href ?? '#';

  return (
    <article className="overflow-hidden bg-white dark:bg-zinc-800/40 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/60">
      <Link href={href} className="block">
        {content}
      </Link>
    </article>
  );
}
