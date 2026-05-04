"use client";

import React, { useState } from "react";
import { EyeIcon, LockKeyhole } from "lucide-react";
import { SectionHeader, FilePreviewModal } from "@/components/shared";
import Image from "next/image";
import pdfIcon from "@/assets/image/icon/pdf.svg";
import wordIcon from "@/assets/image/icon/wordFile.svg";
import { GradientButton } from "@/components/ui";
import { ArticleAccess } from "@/constants/enums";
import { useTranslation } from "@/contexts/TranslationContext";
import { useArticleViewUrl } from "@/lib/api/hooks";

interface DetailFilesProps {
  articleId?: number;
  roi?: string | null;
  contentFile: string | null;
  accessType?: number;
  onViewClick?: () => void;
  isPendingOverride?: boolean;
  title?: string;
}

function getFileName(path: string | null): string {
  if (!path) return "fayl";
  return path.split("/").pop() || "fayl";
}

export const DetailFiles: React.FC<DetailFilesProps> = ({
  articleId,
  contentFile,
  accessType = ArticleAccess.OPEN,
  onViewClick,
  isPendingOverride = false,
  title,
}) => {
  const { t } = useTranslation();
  const isOpen = accessType === ArticleAccess.OPEN;
  const fileName = getFileName(contentFile);
  const isWord =
    fileName.toLowerCase().endsWith(".doc") || fileName.toLowerCase().endsWith(".docx");
  const fileTypeLabel = isWord ? "Word" : "PDF";
  const fileIcon = isWord ? wordIcon : pdfIcon;

  const { mutate: articleViewUrlMutate, isPending: isMutating } = useArticleViewUrl();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const isPending = isPendingOverride || isMutating;

  const handleView = () => {
    if (onViewClick) {
      onViewClick();
      return;
    }
    if (!articleId || !isOpen) return;
    articleViewUrlMutate(articleId, {
      onSuccess: (response: { data?: { url?: string } }) => {
        const url = response?.data?.url ?? "";
        if (url) setPreviewUrl(url);
      },
    });
  };

  const canView = !!contentFile && isOpen;

  return (
    <section>
      {title && <SectionHeader title={title} />}
      <div className="flex flex-col items-start justify-between gap-4 bg-white p-2.5 sm:flex-row sm:items-center sm:gap-6 dark:bg-zinc-900">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#F4F4F4] sm:h-20 sm:w-20">
            <Image src={fileIcon} alt="file" className="h-8 w-8 sm:h-auto sm:w-auto" />
          </div>
          <div>
            <h3 className="font-ibm-sans text-brand text-[16px] leading-6 font-normal tracking-normal sm:text-[20px] sm:leading-7">
              {fileName}
            </h3>
            <p className="font-ibm-mono text-[12px] leading-5 font-normal tracking-[0.32px] break-all text-zinc-400 sm:text-[14px] dark:text-zinc-500">
              {fileTypeLabel}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <GradientButton
            rightIcon={
              canView ? <EyeIcon className="h-5 w-5" /> : <LockKeyhole className="h-5 w-5" />
            }
            onClick={canView ? handleView : undefined}
            disabled={!canView || isPending}
          >
            {isPending ? "..." : t("articles.detail.viewFile")}
          </GradientButton>
        </div>
      </div>

      <FilePreviewModal
        isOpen={!!previewUrl}
        onClose={() => setPreviewUrl(null)}
        file={previewUrl}
        title={fileName}
      />
    </section>
  );
};
