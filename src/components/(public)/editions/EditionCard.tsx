"use client";

import { useState } from "react";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

import { Edition } from "@/types";
import { fullDateFormat } from "@/utils/dateFormats";
import { buildFileUrl } from "@/utils";
import { GradientButton } from "@/components/ui";
import { useTranslation } from "@/contexts/TranslationContext";

type EditionCardProps = {
  edition: Edition;
  onViewFileClick?: (edition: Edition) => void;
};

const EditionCard = ({ edition }: EditionCardProps) => {
  const { t } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [imgError, setImgError] = useState(false);

  const date = edition.published_at ? fullDateFormat(edition.published_at) : "";
  const currentQs = searchParams.toString();
  const detailHref = currentQs
    ? `/editions/${edition.id}?from=${encodeURIComponent(currentQs)}`
    : `/editions/${edition.id}`;
  const coverUrl = buildFileUrl(edition.cover_image);
  const showImage = !!coverUrl && !imgError;

  return (
    <div
      onClick={() => router.push(detailHref)}
      className="group hover:border-brand/40 relative flex cursor-pointer flex-col overflow-hidden border border-zinc-200/80 bg-white transition-colors duration-300"
    >
      <div className="absolute top-3 right-3 z-10 translate-y-1 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <GradientButton
          href={detailHref}
          rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
          className="h-8! px-3! text-[12px]!"
        >
          {t("common.readMore")}
        </GradientButton>
      </div>

      <div className="relative aspect-3/4 w-full overflow-hidden bg-zinc-100">
        {showImage ? (
          <img
            src={coverUrl}
            alt={edition.name}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex h-full w-full animate-pulse items-center justify-center bg-gray-300/60 text-white">
            <ImageIcon className="h-12 w-12" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="border-t border-zinc-200/80 px-3 py-2.5 dark:border-zinc-800">
        <p className="font-ibm-sans line-clamp-1 text-center text-[13px] font-medium text-zinc-700 dark:text-zinc-200">
          {edition.name}
          {date && <span className="text-zinc-500 dark:text-zinc-400"> ({date})</span>}
        </p>
      </div>
    </div>
  );
};

export default EditionCard;
