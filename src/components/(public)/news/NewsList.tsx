'use client';

import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';
import calendarIcon from '@/assets/image/icon/calendar.svg';
import eyeIcon from '@/assets/image/icon/eye.svg';

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  views: number;
  image: StaticImageData | string;
  type: 'featured' | 'medium' | 'small';
};

type NewsListProps = {
  items: NewsItem[];
};

export const NewsList = ({ items }: NewsListProps) => {
  const featured = items.filter((n) => n.type === 'featured');
  const medium = items.filter((n) => n.type === 'medium');
  const small = items.filter((n) => n.type === 'small');
  const firstMedium = medium.slice(0, 2);
  const lastMedium = medium.slice(2);
  const smallGrid = small;

  return (
    <div className="flex flex-col gap-2.5">
      {/* 0-index: Featured — rasm 371×278 */}
      {featured.map((news) => (
        <article
          key={news.id}
          className="bg-white dark:bg-zinc-800 overflow-hidden flex flex-col md:flex-row group transition-shadow"
        >
          <div
            className="relative w-full shrink-0 overflow-hidden md:w-[371px] md:h-[278px] aspect-[371/278] md:aspect-auto"
            style={{ maxWidth: '100%' }}
          >
            <Image
              src={news.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 371px"
            />
          </div>
          <div className="p-4 md:p-5 flex flex-col flex-grow">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans font-normal text-[20px] sm:text-[24px] md:text-[28px] leading-[26px] sm:leading-[32px] md:leading-[36px] tracking-normal text-brand mb-2 hover:text-brand transition-colors cursor-pointer">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans font-normal text-[15px] sm:text-[18px] md:text-[20px] leading-[22px] sm:leading-[26px] md:leading-[28px] tracking-normal text-gray-foreground mb-4 md:mb-5 line-clamp-3 sm:line-clamp-4">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.date}</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.views}</span>
              </div>
            </div>
          </div>
        </article>
      ))}

      {/* 2 ta uzun (medium) — rasm 223×168 */}
      {firstMedium.map((news) => (
        <article
          key={news.id}
          className="bg-white dark:bg-zinc-800 overflow-hidden flex flex-col sm:flex-row group transition-shadow"
        >
          <div className="relative w-full sm:w-[223px] h-[168px] sm:shrink-0 overflow-hidden">
            <Image src={news.image} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 223px" />
          </div>
          <div className="p-3 sm:p-2.5 flex flex-col flex-grow">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans font-normal text-[18px] sm:text-[20px] leading-[24px] sm:leading-[28px] tracking-normal text-brand mb-1.5 hover:text-brand transition-colors cursor-pointer line-clamp-2 sm:line-clamp-none">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans font-normal text-[14px] sm:text-[16px] leading-[20px] sm:leading-[22px] tracking-normal text-gray-foreground mb-3 line-clamp-2 sm:line-clamp-3">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.date}</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.views}</span>
              </div>
            </div>
          </div>
        </article>
      ))}

      {/* 4 ta grid (2×2) — rasm 223×168 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {smallGrid.map((news) => (
          <article
            key={news.id}
            className="bg-white dark:bg-zinc-800 overflow-hidden flex flex-col sm:flex-row group transition-shadow h-full"
          >
            <div className="relative w-full sm:w-[223px] h-[168px] shrink-0 overflow-hidden">
              <Image src={news.image} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 223px" />
            </div>
            <div className="p-2.5 flex flex-col flex-grow min-w-0">
              <Link href={`/news/${news.id}`}>
                <h2 className="font-ibm-sans font-normal text-[20px] leading-[28px] tracking-normal text-brand mb-1 hover:text-brand transition-colors cursor-pointer line-clamp-2">
                  {news.title}
                </h2>
              </Link>
              <p className="font-ibm-sans font-normal text-[16px] leading-[22px] tracking-normal text-gray-foreground mb-2 line-clamp-2">
                {news.description}
              </p>
              <div className="mt-auto flex items-center gap-12">
                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                  <Image src={calendarIcon} alt="calendar" />
                  <span className="font-ibm-sans font-normal text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.date}</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                  <Image src={eyeIcon} alt="eye" />
                  <span className="font-ibm-sans font-normal text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.views}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Yana 2 ta uzun (medium) — rasm 223×168 */}
      {lastMedium.map((news) => (
        <article
          key={news.id}
          className="bg-white dark:bg-zinc-800 overflow-hidden flex flex-col sm:flex-row group transition-shadow"
        >
          <div className="relative w-full sm:w-[223px] h-[168px] sm:shrink-0 overflow-hidden">
            <Image src={news.image} alt="" fill className="object-cover" sizes="(max-width: 640px) 100vw, 223px" />
          </div>
          <div className="p-3 sm:p-2.5 flex flex-col flex-grow">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans font-normal text-[18px] sm:text-[20px] leading-[24px] sm:leading-[28px] tracking-normal text-brand mb-1.5 hover:text-brand transition-colors cursor-pointer line-clamp-2 sm:line-clamp-none">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans font-normal text-[14px] sm:text-[16px] leading-[20px] sm:leading-[22px] tracking-normal text-gray-foreground mb-3 line-clamp-2 sm:line-clamp-3">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.date}</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans font-normal text-[13px] sm:text-[14px] leading-[18px] text-gray-foreground tracking-[0.16px]">{news.views}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default NewsList;
