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
        className="!object-cover !w-[200px] !h-[168px]"
      />
      <div className="flex flex-col justify-between gap-2 p-2.5">
        <div>
          <h3 className="font-ibm-sans font-normal mb-0.5 text-[20px] leading-[28px] tracking-normal text-brand  dark:text-primary line-clamp-2">
            {item.title}
          </h3>
          <p className="font-ibm-sans font-normal text-[16px] leading-[22px] tracking-normal text-zinc-500 dark:text-zinc-400 line-clamp-2">
            {item.description}
          </p>
        </div>
        <div className="flex items-center gap-4 pt-1 text-[14px] text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Image src={calendarIcon} alt="" width={18} height={18} />
            {item.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Image src={eyeIcon} alt="" width={18} height={18} />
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
