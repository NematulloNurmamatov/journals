"use client";

import { Calendar, FileText, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { Edition } from "@/types";
import { fullDateFormat } from "@/utils/dateFormats";
import { ImagePreview } from "@/components/shared";

type EditionCardProps = {
  edition: Edition;
  onViewFileClick?: (edition: Edition) => void;
};

const EditionCard = ({ edition, onViewFileClick }: EditionCardProps) => {
  const searchParams = useSearchParams();

  const date = edition.published_at ? fullDateFormat(edition.published_at) : "";
  const currentQs = searchParams.toString();
  const detailHref = currentQs
    ? `/editions/${edition.id}?from=${encodeURIComponent(currentQs)}`
    : `/editions/${edition.id}`;

  return (
    <div className="group hover:border-brand/40 relative flex flex-col gap-3 overflow-hidden border border-zinc-200/80 bg-white p-3 transition-colors duration-300 sm:flex-row sm:gap-5 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-teal-500/40">
      {/* Cover */}
      <div className="relative h-40 w-full shrink-0 overflow-hidden bg-zinc-100 sm:h-[150px] sm:w-[110px] dark:bg-zinc-800">
        <ImagePreview src={edition.cover_image} alt={edition.name} iconSize={12} />
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <Link
            href={detailHref}
            className="font-ibm-sans hover:text-brand line-clamp-2 text-sm leading-snug font-semibold text-zinc-900 transition-colors duration-200 sm:text-base sm:leading-[24px] dark:text-zinc-100 dark:hover:text-teal-300"
          >
            {edition.name}
          </Link>

          {date && (
            <div className="mt-2 inline-flex items-center gap-1.5 bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-600 sm:text-xs dark:bg-zinc-800 dark:text-zinc-400">
              <Calendar className="h-3 w-3" />
              {date}
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-zinc-200 pt-3 sm:mt-4 dark:border-zinc-800">
          {edition.file && (
            <button
              type="button"
              onClick={() => onViewFileClick?.(edition)}
              className="hover:border-brand/50 hover:text-brand inline-flex items-center gap-1.5 border border-zinc-200 px-3 py-1.5 text-[11px] font-medium text-zinc-700 transition-colors sm:text-xs dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-teal-500/50 dark:hover:text-teal-400"
            >
              <FileText className="h-3.5 w-3.5" />
              Faylni ko&apos;rish
            </button>
          )}

          <Link
            href={detailHref}
            className="group/detail bg-brand hover:bg-brand/90 inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium text-white transition-colors duration-200 sm:text-xs dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            Batafsil
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/detail:translate-x-0.5 group-hover/detail:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EditionCard;
