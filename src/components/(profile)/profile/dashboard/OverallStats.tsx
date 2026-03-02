"use client";

import { BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";

export const OverallStats = () => {
  return (
    <div className="flex flex-col justify-between border bg-white p-5 lg:col-span-4">
      <div className="mb-2.5 space-y-2.5">
        <div className="flex items-center gap-2.5">
          <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
            <BarChart3 className="h-6 w-6" />
          </div>
          <span className="text-brand text-3xl font-normal">0</span>
        </div>

        <div className="text-brand text-base">
          <p>Iqtiboslar soni (Citation count)</p>
          <p>Maqolalar soni (Publications)</p>
          <p>Ko'rishlar soni (Views)</p>
          <p>Reytinglar (Article ratings)</p>
          <p>Faollik ko'rsatkichi (Engagement)</p>
        </div>
      </div>

      <div>
        <Link
          href="#"
          className="flex items-center gap-1 text-base font-medium text-blue-600 hover:text-blue-700"
        >
          H-index (UzSCI) <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
};
