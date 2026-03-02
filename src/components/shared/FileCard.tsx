"use client";

import { Eye, Download } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";
import Image from "next/image";
import word from "@/assets/image/word.png";
import pdf from "@/assets/image/pdf.png";

interface FileCardProps {
  title: string;
  fileName: string;
  fileSize: string;
  date: string;
  type: "word" | "pdf";
  onView?: () => void;
  onDownload?: () => void;
}

export function FileCard({
  title,
  fileName,
  fileSize,
  date,
  type,
  onView,
  onDownload,
}: FileCardProps) {
  const isWord = type === "word";

  return (
    <div className="space-y-2 md:space-y-4">
      <ProfilePageTitle title={title} />
      <div className="bg-brand-foreground flex items-center justify-between gap-3 p-3 md:gap-4 md:p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-4">
          <div className="relative h-10 w-10 shrink-0 md:h-14 md:w-14">
            {isWord ? (
              <Image src={word} alt="Word" fill className="object-contain" />
            ) : (
              <Image src={pdf} alt="PDF" fill className="object-contain" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-brand truncate text-sm font-medium md:text-base" title={fileName}>
              {fileName}
            </p>
            <div className="text-brand/60 mt-0.5 flex flex-wrap items-center gap-2 text-xs md:mt-1 md:gap-3 md:text-sm">
              <span className="shrink-0">{fileSize}</span>
              <span className="truncate">{date}</span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onView && (
            <GradientButton
              variant="ghost"
              className="group h-8 w-8 rounded-full p-0 md:h-9 md:w-9"
              onClick={onView}
            >
              <Eye className="h-4 w-4 text-blue-500 transition-transform group-hover:scale-110 md:h-5 md:w-5" />
            </GradientButton>
          )}
          {onDownload && (
            <GradientButton
              variant="ghost"
              className="group h-8 w-8 rounded-full p-0 md:h-9 md:w-9"
              onClick={onDownload}
            >
              <Download className="h-4 w-4 text-blue-500 transition-transform group-hover:scale-110 md:h-5 md:w-5" />
            </GradientButton>
          )}
        </div>
      </div>
    </div>
  );
}
