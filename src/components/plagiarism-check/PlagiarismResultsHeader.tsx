"use client";

import React from "react";
import { Download, FileSearch, type LucideIcon } from "lucide-react";
import { GradientButton } from "@/components/ui";

interface PlagiarismResultsHeaderProps {
  /** Chap tomonda ko‘rsatiladigan katta ikonka */
  leadingIcon?: LucideIcon;
  title?: string;
  description?: string;
  onDownloadFullReport?: () => void;
  onDownloadShortReport?: () => void;
}

const PlagiarismResultsHeader: React.FC<PlagiarismResultsHeaderProps> = ({
  leadingIcon: LeadingIcon = FileSearch,
  title,
  description,
  onDownloadFullReport,
  onDownloadShortReport,
}) => {
  const defaultTitle = title ?? "Anti-plagiat tekshiruvi natijalari";
  const defaultDescription =
    description ??
    "Quyidagi ko‘rsatkichlar hujjatning o‘zlashtirish, iqtibos va boshqa qismlar nisbiy ulushini bildiradi. To‘liq va qisqa hisobotlarni yuklab olishingiz mumkin.";

  return (
    <div className="mb-6 flex flex-col items-center gap-4 border-b-2 md:flex-row md:items-start md:justify-between">
      <div className="flex max-w-md shrink-0 items-center justify-start">
        <LeadingIcon
          className="text-blue/75 h-28 w-28 md:h-32 md:w-32"
          strokeWidth={1.15}
          aria-hidden
        />
      </div>
      <div className="flex-1">
        <h2 className="text-foreground mb-3 text-xl font-semibold">{defaultTitle}</h2>
        <p className="text-foreground text-base leading-relaxed">{defaultDescription}</p>
      </div>
      <div className="flex flex-col gap-2 md:shrink-0">
        <GradientButton
          type="button"
          variant={onDownloadFullReport ? "solid" : "outline"}
          disabled={!onDownloadFullReport}
          onClick={() => onDownloadFullReport?.()}
          leftIcon={<Download className="h-4 w-4 shrink-0" aria-hidden />}
          className="text-sm font-medium whitespace-nowrap"
        >
          To‘liq hisobot
        </GradientButton>
        <GradientButton
          type="button"
          variant={onDownloadShortReport ? "solid" : "outline"}
          disabled={!onDownloadShortReport}
          onClick={() => onDownloadShortReport?.()}
          leftIcon={<Download className="h-4 w-4 shrink-0" aria-hidden />}
          className="text-sm font-medium whitespace-nowrap"
        >
          Qisqa hisobot
        </GradientButton>
      </div>
    </div>
  );
};

export default PlagiarismResultsHeader;
