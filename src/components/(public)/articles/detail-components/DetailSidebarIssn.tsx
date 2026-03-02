"use client";

import React from "react";
import { Article } from "@/types";

const IssnItem = ({ label, value }: { label: string; value: string | number }) => (
  <div className="group relative">
    <div className="relative ml-2 -skew-x-10 border-y border-r border-zinc-100 bg-white px-4 py-2.5 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] transition-transform hover:translate-x-1 sm:px-6 sm:py-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex skew-x-10 items-center justify-between gap-2">
        <span className="text-sm text-zinc-600 sm:text-lg dark:text-zinc-400">{label}:</span>
        <span className="text-brand text-sm font-semibold break-all sm:text-base">{value}</span>
      </div>
    </div>
  </div>
);

interface DetailSidebarIssnProps {
  article: Article;
}

export const DetailSidebarIssn: React.FC<DetailSidebarIssnProps> = ({ article }) => {
  const journal = article.journal;
  const issnData = [
    { label: "DOi", value: journal?.issn_online ?? "-" },
    { label: "ROI", value: journal?.issn ?? "-" },
  ];

  return (
    <div className="space-y-4">
      {issnData.map((item, index) => (
        <IssnItem key={index} label={item.label} value={item.value} />
      ))}
    </div>
  );
};
