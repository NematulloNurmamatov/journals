"use client";

import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import calendarIcon from "@/assets/image/icon/calendar.svg";
import eyeIcon from "@/assets/image/icon/eye.svg";

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  views: number;
  image: StaticImageData | string;
  type: "featured" | "medium" | "small";
};

type NewsListProps = {
  items: NewsItem[];
};

export const NewsList = ({ items }: NewsListProps) => {
  const featured = items.filter((n) => n.type === "featured");
  const medium = items.filter((n) => n.type === "medium");
  const small = items.filter((n) => n.type === "small");
  const firstMedium = medium.slice(0, 2);
  const lastMedium = medium.slice(2);
  const smallGrid = small;

  return (
    <div className="flex flex-col gap-2.5">
      {/* 0-index: Featured — rasm 371×278 */}
      {featured.map((news) => (
        <article
          key={news.id}
          className="group flex flex-col overflow-hidden bg-white transition-shadow md:flex-row dark:bg-zinc-800"
        >
          <div
            className="relative aspect-[371/278] w-full shrink-0 overflow-hidden md:aspect-auto md:h-[278px] md:w-[371px]"
            style={{ maxWidth: "100%" }}
          >
            <Image
              src={news.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 371px"
            />
          </div>
          <div className="flex flex-grow flex-col p-4 md:p-5">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans text-brand hover:text-brand mb-2 cursor-pointer text-[20px] leading-[26px] font-normal tracking-normal transition-colors sm:text-[24px] sm:leading-[32px] md:text-[28px] md:leading-[36px]">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans text-gray-foreground mb-4 line-clamp-3 text-[15px] leading-[22px] font-normal tracking-normal sm:line-clamp-4 sm:text-[18px] sm:leading-[26px] md:mb-5 md:text-[20px] md:leading-[28px]">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.date}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.views}
                </span>
              </div>
            </div>
          </div>
        </article>
      ))}

      {/* 2 ta uzun (medium) — rasm 223×168 */}
      {firstMedium.map((news) => (
        <article
          key={news.id}
          className="group flex flex-col overflow-hidden bg-white transition-shadow sm:flex-row dark:bg-zinc-800"
        >
          <div className="relative h-[168px] w-full overflow-hidden sm:w-[223px] sm:shrink-0">
            <Image
              src={news.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 223px"
            />
          </div>
          <div className="flex flex-grow flex-col p-3 sm:p-2.5">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans text-brand hover:text-brand mb-1.5 line-clamp-2 cursor-pointer text-[18px] leading-[24px] font-normal tracking-normal transition-colors sm:line-clamp-none sm:text-[20px] sm:leading-[28px]">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans text-gray-foreground mb-3 line-clamp-2 text-[14px] leading-[20px] font-normal tracking-normal sm:line-clamp-3 sm:text-[16px] sm:leading-[22px]">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.date}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.views}
                </span>
              </div>
            </div>
          </div>
        </article>
      ))}

      {/* 4 ta grid (2×2) — rasm 223×168 */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {smallGrid.map((news) => (
          <article
            key={news.id}
            className="group flex h-full flex-col overflow-hidden bg-white transition-shadow sm:flex-row dark:bg-zinc-800"
          >
            <div className="relative h-[168px] w-full shrink-0 overflow-hidden sm:w-[223px]">
              <Image
                src={news.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 223px"
              />
            </div>
            <div className="flex min-w-0 flex-grow flex-col p-2.5">
              <Link href={`/news/${news.id}`}>
                <h2 className="font-ibm-sans text-brand hover:text-brand mb-1 line-clamp-2 cursor-pointer text-[20px] leading-[28px] font-normal tracking-normal transition-colors">
                  {news.title}
                </h2>
              </Link>
              <p className="font-ibm-sans text-gray-foreground mb-2 line-clamp-2 text-[16px] leading-[22px] font-normal tracking-normal">
                {news.description}
              </p>
              <div className="mt-auto flex items-center gap-12">
                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                  <Image src={calendarIcon} alt="calendar" />
                  <span className="font-ibm-sans text-gray-foreground text-[14px] leading-[18px] font-normal tracking-[0.16px]">
                    {news.date}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400 dark:text-zinc-500">
                  <Image src={eyeIcon} alt="eye" />
                  <span className="font-ibm-sans text-gray-foreground text-[14px] leading-[18px] font-normal tracking-[0.16px]">
                    {news.views}
                  </span>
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
          className="group flex flex-col overflow-hidden bg-white transition-shadow sm:flex-row dark:bg-zinc-800"
        >
          <div className="relative h-[168px] w-full overflow-hidden sm:w-[223px] sm:shrink-0">
            <Image
              src={news.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 223px"
            />
          </div>
          <div className="flex flex-grow flex-col p-3 sm:p-2.5">
            <Link href={`/news/${news.id}`}>
              <h2 className="font-ibm-sans text-brand hover:text-brand mb-1.5 line-clamp-2 cursor-pointer text-[18px] leading-[24px] font-normal tracking-normal transition-colors sm:line-clamp-none sm:text-[20px] sm:leading-[28px]">
                {news.title}
              </h2>
            </Link>
            <p className="font-ibm-sans text-gray-foreground mb-3 line-clamp-2 text-[14px] leading-[20px] font-normal tracking-normal sm:line-clamp-3 sm:text-[16px] sm:leading-[22px]">
              {news.description}
            </p>
            <div className="mt-auto flex items-center gap-6 sm:gap-12">
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={calendarIcon} alt="calendar" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.date}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Image src={eyeIcon} alt="eye" width={16} height={16} />
                <span className="font-ibm-sans text-gray-foreground text-[13px] leading-[18px] font-normal tracking-[0.16px] sm:text-[14px]">
                  {news.views}
                </span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default NewsList;
