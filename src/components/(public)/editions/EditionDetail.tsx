"use client";

import { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, FileText, Globe, Hash, ArrowUpRight } from "lucide-react";

import { useEditionDetail } from "@/lib/api/hooks";
import { FILE_URL } from "@/constants";
import { fullDateFormat } from "@/utils/dateFormats";
import {
  EmptyState,
  FilePreviewModal,
  HeroTitle,
  ImagePreview,
  PageBanner,
  Skeleton,
} from "@/components/shared";

function buildFullUrl(path?: string) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("blob:")) {
    return path;
  }
  return FILE_URL ? `${FILE_URL}${path.startsWith("/") ? "" : "/"}${path}` : path;
}

const EditionDetail = () => {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const fromQs = searchParams.get("from") ?? "";
  const backHref = fromQs ? `/editions?${fromQs}` : "/editions";
  const id = Number(params?.id);

  const { data, isLoading, isError } = useEditionDetail(Number.isFinite(id) ? id : undefined);
  const edition = data?.data;

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const fileUrl = buildFullUrl(edition?.file);

  const date = edition?.published_at ? fullDateFormat(edition.published_at) : "";
  const issueValue = edition?.issue || edition?.number || "";
  const journalName = edition?.journal?.name?.uz;

  return (
    <>
      <PageBanner>
        <HeroTitle title={edition?.name || "Nashr"} />
      </PageBanner>

      <div className="relative -top-8 lg:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            href={backHref}
            className="mb-5 inline-flex cursor-pointer items-center gap-1.5 text-sm text-gray-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Orqaga
          </Link>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr]">
              <Skeleton className="h-[380px] w-full" />
              <div className="flex flex-col gap-3">
                <Skeleton className="h-8 w-2/3" />
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
          ) : isError || !edition ? (
            <EmptyState
              title="Nashr topilmadi"
              description="So'ralgan nashr mavjud emas yoki yuklashda xatolik yuz berdi."
              className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr] lg:gap-8">
              {/* Cover */}
              <div className="relative h-[380px] w-full overflow-hidden border border-zinc-200/80 bg-zinc-100 md:h-[400px] dark:border-zinc-800 dark:bg-zinc-800">
                <ImagePreview src={edition.cover_image} alt={edition.name} />
              </div>

              {/* Info */}
              <div className="flex flex-col gap-5 border border-zinc-200/80 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <div>
                  <h1 className="font-ibm-sans text-xl leading-snug font-semibold text-zinc-900 sm:text-2xl dark:text-zinc-100">
                    {edition.name}
                  </h1>

                  {journalName && (
                    <Link
                      href={edition.journal?.website ? edition.journal.website : "#"}
                      target={edition.journal?.website ? "_blank" : undefined}
                      rel={edition.journal?.website ? "noopener noreferrer" : undefined}
                      className="text-brand hover:text-brand/80 mt-2 inline-flex items-center gap-1.5 text-sm transition-colors dark:text-teal-400 dark:hover:text-teal-300"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      {journalName}
                    </Link>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-zinc-100 pt-4 sm:grid-cols-2 dark:border-zinc-800">
                  {date && (
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                        <Calendar className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                          Chiqarilgan sana
                        </div>
                        <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {date}
                        </div>
                      </div>
                    </div>
                  )}

                  {edition.volume && (
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                        <BookOpen className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                          Volume
                        </div>
                        <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {edition.volume}
                        </div>
                      </div>
                    </div>
                  )}

                  {issueValue && (
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                        <Hash className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                          Son
                        </div>
                        <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          №{issueValue}
                        </div>
                      </div>
                    </div>
                  )}

                  {edition.journal?.issn && (
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                        <FileText className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                      </div>
                      <div>
                        <div className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
                          ISSN
                        </div>
                        <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {edition.journal.issn}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {edition.file && (
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <FileText className="h-3.5 w-3.5" />
                      PDF fayl mavjud
                    </div>

                    <button
                      type="button"
                      onClick={() => setPreviewUrl(fileUrl)}
                      className="group/btn bg-brand hover:bg-brand/90 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white transition-colors sm:text-sm dark:bg-teal-600 dark:hover:bg-teal-500"
                    >
                      Faylni ko&apos;rish
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <FilePreviewModal
        isOpen={!!previewUrl}
        onClose={() => setPreviewUrl(null)}
        file={previewUrl}
        title={edition?.name}
      />
    </>
  );
};

export default EditionDetail;
