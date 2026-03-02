"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageBanner, HeroTitle } from "@/components/shared";
import PublicationCard, { type Publication } from "./PublicationCard";

const MOCK_PUBLICATIONS: Publication[] = [
  {
    id: "1",
    title: "ZAMONAVIY SANOATNI SHAKLLANTIRISHDA YANGI QADAMLAR",
    issue: "5-son",
    date: "30-apr, 2022",
    location: "O'zbek",
    views: 760,
  },
  {
    id: "2",
    title: "YETAKCHI SANOAT KOMPANIYALARI O'ZBEKISTONDA YANADA RIVOJLANISHI",
    issue: "4-son",
    date: "15-mar, 2022",
    location: "O'zbek",
    views: 680,
  },
  {
    id: "3",
    title: "YANGI INNOVATSION TEXNOLOGIYALAR VA ULARNING AMALGA OSHIRISH STRATEGIYALARI",
    issue: "3-son",
    date: "10-fev, 2022",
    location: "O'zbek",
    views: 920,
  },
  {
    id: "4",
    title: "O'ZBEKISTONDA RIVOJLANISH MUDDATIDA YANGI SANOAT LOYIHALARI",
    issue: "2-son",
    date: "15-yan, 2022",
    location: "O'zbek",
    views: 845,
  },
  {
    id: "5",
    title:
      "O'ZBEKISTON YENGIL SANOATINING TIKLANGAN VA RIVOJLANGAN ISHLAB CHIQARISH KORXONALARINING ROLI",
    issue: "1-son",
    date: "21-dek, 2021",
    location: "O'zbek",
    views: 763,
  },
];

const SORT_OPTIONS = [
  { value: "yillik", label: "Yillik" },
  { value: "son", label: "Son bo'yicha" },
  { value: "sana", label: "Sana bo'yicha" },
] as const;

const Publications = () => {
  const [sort, setSort] = useState<string>("yillik");

  return (
    <>
      <PageBanner>
        <HeroTitle title="Nashrlar" />
      </PageBanner>

      <div className="relative -top-8 md:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-6 flex flex-col items-stretch justify-between gap-3 sm:mb-8 sm:gap-4 md:flex-row md:items-center">
            <div className="relative w-full border border-zinc-200 bg-white p-2 md:h-[52px] md:w-96 dark:border-zinc-700 dark:bg-zinc-800">
              <Search className="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Nomini izlash..."
                className="h-full w-full border-none bg-transparent py-1.5 pr-4 pl-8 text-sm text-zinc-600 outline-none placeholder:text-zinc-400 sm:h-auto sm:py-0 sm:text-base dark:text-zinc-300"
              />
            </div>

            <div className="flex items-center gap-2 border border-zinc-200 bg-white p-2 text-sm text-zinc-600 md:h-[52px] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
              <span className="shrink-0">Saralash:</span>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-8 min-w-[120px] border-zinc-200 bg-white font-semibold text-zinc-900 sm:h-9 sm:min-w-[140px] dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100">
                  <SelectValue placeholder="Yillik" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {MOCK_PUBLICATIONS.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Publications;
