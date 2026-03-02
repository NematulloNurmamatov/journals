"use client";

import React from "react";
import { ExternalLink, Download } from "lucide-react";
import { SectionHeader } from "@/components/shared";
import Image from "next/image";
import pdfIcon from "@/assets/image/icon/pdf.svg";
import { GradientButton } from "@/components/ui";

interface DetailFilesProps {
  articleId: number;
  roi: string | null;
}

export const DetailFiles: React.FC<DetailFilesProps> = ({ articleId, roi }) => {
  return (
    <section>
      <SectionHeader title="Maqola faylini ko'rish" />
      <div className="flex flex-col items-start justify-between gap-4 bg-white p-2.5 sm:flex-row sm:items-center sm:gap-6 dark:bg-zinc-900">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#F4F4F4] sm:h-20 sm:w-20">
            <Image src={pdfIcon} alt="file" className="h-8 w-8 sm:h-auto sm:w-auto" />
          </div>
          <div>
            <h3 className="font-ibm-sans text-brand text-[16px] leading-6 font-normal tracking-normal sm:text-[20px] sm:leading-7">
              fayl_{articleId}
            </h3>
            <p className="font-ibm-mono text-[12px] leading-5 font-normal tracking-[0.32px] break-all text-zinc-400 sm:text-[14px] dark:text-zinc-500">
              {roi || `ABC-${articleId}-0001`}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <button className="font-ibm-sans group flex items-center justify-center gap-2 border-2 border-[#054C54] px-4 py-[9px] text-[13px] leading-4.5 font-normal tracking-[0.16px] text-[#054C54] transition-all hover:bg-[#054C54] hover:text-white sm:px-6 sm:text-[14px] dark:border-emerald-500 dark:text-emerald-500 dark:hover:bg-emerald-500 dark:hover:text-zinc-950">
            Faylni online ko'rish
            <ExternalLink className="h-4 w-4" />
          </button>
          <GradientButton>
            Faylni yuklab olish
            <Download className="h-4 w-4" />
          </GradientButton>
        </div>
      </div>
    </section>
  );
};
