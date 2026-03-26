"use client";

import { StaticImageData } from "next/image";

import { NewsCard } from "../../(public)/home/news/NewsCard";

export type NewsItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  views: number;
  image: StaticImageData | string;
  type?: "featured" | "medium" | "small";
};

type NewsListProps = {
  items: NewsItem[];
};

export const NewsList = ({ items }: NewsListProps) => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
      {items.map((news) => (
        <NewsCard
          key={news.id}
          item={{
            ...news,
            href: `/news/${news.id}`,
          }}
        />
      ))}
    </div>
  );
};

export default NewsList;
