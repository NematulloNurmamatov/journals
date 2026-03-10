"use client";

import { NewsCard } from "./NewsCard";
import type { NewsItem } from "./NewsCard";
import bgImg from "@/assets/image/img/image (3).svg";
import { SectionHeader } from "@/components/shared";
import { ArrowRightIcon } from "lucide-react";

const MOCK_NEWS: NewsItem[] = [
  {
    id: "1",
    title: "Umumiy sintezning kelajagi",
    description:
      "Zamonaviy kimyo va sintez texnologiyalari bo'yicha yangi tadqiqotlar va istiqbollar.",
    date: "30-apr, 2022",
    views: 760,
    image: bgImg,
    href: "#",
  },
  {
    id: "2",
    title: "Sirli elektridlar bilan tanishing. Ushbu kimyoviy g'alati narsalar...",
    description:
      "Elektridlar — noyob kimyoviy birikmalar, ularning xossalari va qo'llanilishi haqida.",
    date: "15-may, 2022",
    views: 542,
    image: bgImg,
    href: "#",
  },
  {
    id: "3",
    title: "Batareyalar va yangi energiya saqlash texnologiyalari",
    description:
      "Zamonaviy batareya turlari, ularning afzalliklari va kelajakdagi rivojlanish yo'nalishlari.",
    date: "22-iyun, 2022",
    views: 421,
    image: bgImg,
    href: "#",
  },
  {
    id: "4",
    title: "Ilmiy anjumanlar va xalqaro hamkorlik",
    description: "So'nggi konferensiyalar va mutaxassislar o'rtasidagi muhokamalar haqida hisobot.",
    date: "10-iyul, 2022",
    views: 318,
    image: bgImg,
    href: "#",
  },
];

export function NewsSection() {
  return (
    <section>
      <SectionHeader
        title="Yangiliklar"
        buttonText="Barcha yangiliklar"
        rightIcon={<ArrowRightIcon size={20} />}
        href="/news"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {MOCK_NEWS.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
