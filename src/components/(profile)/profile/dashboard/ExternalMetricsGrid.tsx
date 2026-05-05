"use client";

import Image from "next/image";
import scopusLogo from "@/assets/image/scopus.png";
import wosLogo from "@/assets/image/wos.png";
import { Clock, FileText } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useUserProfile } from "@/lib/api/hooks/useUser";
// import etaqrizLogo from "@/assets/image/taqriz.png";

export const ExternalMetricsGrid = () => {
  const { t } = useTranslation();
  const { data: profileResponse } = useUserProfile();
  const profile = profileResponse?.data;

  const scopusHIndex =
    profile?.research_metrics?.find((m) => m.source.toLowerCase() === "scopus")?.h_index || 0;
  const wosHIndex =
    profile?.research_metrics?.find(
      (m) => m.source.toLowerCase() === "wos" || m.source.toLowerCase() === "web of science",
    )?.h_index || 0;

  return (
    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-5 lg:col-span-8">
      {/* Scopus H-index */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={scopusLogo} alt="Scopus" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">{scopusHIndex}</p>
          <p className="text-brand/70 text-sm font-medium">
            {t("profile.dashboard.externalMetrics.scopusHIndex")}
          </p>
        </div>
      </div>

      {/* WoS H-index */}
      <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={wosLogo} alt="WoS" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">{wosHIndex}</p>
          <p className="text-brand/70 text-sm font-medium">
            {t("profile.dashboard.externalMetrics.wosHIndex")}
          </p>
        </div>
      </div>
      {/* Articles Count */}
      <div className="flex items-center gap-2.5 border bg-white p-6">
        <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
          <FileText className="h-6 w-6" />
        </div>
        <div>
          <p className="text-brand text-2xl font-normal">
            {profile?.published_artilcles_count || 0}
          </p>
          <p className="text-brand/70 text-sm font-medium">
            {t("profile.dashboard.externalMetrics.totalArticles")}
          </p>
        </div>
      </div>

      {/* In Progress */}
      <div className="flex items-center gap-2.5 border bg-white p-6">
        <div className="text-brand flex h-10 w-10 items-center justify-center bg-cyan-100">
          <Clock className="h-6 w-6" />
        </div>
        <div>
          <p className="text-brand text-2xl font-normal">
            {profile?.proccesing_articles_count || 0}
          </p>
          <p className="text-brand/70 text-sm font-medium">
            {t("profile.dashboard.externalMetrics.articlesInProgress")}
          </p>
        </div>
      </div>
      {/* E-Taqriz Rating */}
      {/* <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={etaqrizLogo} alt="E-Taqriz" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">{t("profile.dashboard.externalMetrics.etaqrizRating")}</p>
        </div>
      </div> */}

      {/* Reviews Given */}
      {/* <div className="flex items-center border bg-white">
        <div className="relative h-25 w-25">
          <Image src={etaqrizLogo} alt="Reviews Given" fill className="object-contain" />
        </div>
        <div className="space-1">
          <p className="text-brand text-2xl font-normal">0</p>
          <p className="text-brand/70 text-sm font-medium">{t("profile.dashboard.externalMetrics.reviewsGiven")}</p>
        </div>
      </div> */}
    </div>
  );
};
