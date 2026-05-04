"use client";

import { BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/contexts/TranslationContext";

export const OverallStats = () => {
  const { t } = useTranslation();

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
          <p>{t("profile.dashboard.overallStats.citations")}</p>
          <p>{t("profile.dashboard.overallStats.publications")}</p>
          <p>{t("profile.dashboard.overallStats.views")}</p>
          <p>{t("profile.dashboard.overallStats.ratings")}</p>
          <p>{t("profile.dashboard.overallStats.engagement")}</p>
        </div>
      </div>

      <div>
        <Link
          href="#"
          className="flex items-center gap-1 text-base font-medium text-blue-600 hover:text-blue-700"
        >
          {t("profile.dashboard.overallStats.hindex")} <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
};
