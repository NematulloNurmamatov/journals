"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { PageBanner, HeroTitle, EmptyState, Skeleton, FilePreviewModal } from "@/components/shared";
import { useEditions } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { Edition } from "@/types";
import { yearFormat } from "@/utils/dateFormats";
import EditionCard from "./EditionCard";
import { Pagination } from "../articles/components/Pagination";

const groupByYear = (items: Edition[]) => {
  const groups = new Map<string, Edition[]>();
  items.forEach((edition) => {
    const year = edition.published_at ? yearFormat(edition.published_at) : "—";
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(edition);
  });
  return Array.from(groups.entries()).sort(([a], [b]) => b.localeCompare(a));
};

const PAGE_SIZE = 8;

const Editions = () => {
  const journalId = useAppSelector(getJournalId);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialPage = Math.max(1, Number(searchParams.get("page")) || 1);

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (searchQuery === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, debouncedSearch]);

  useEffect(() => {
    setSearchQuery(initialQuery);
    setDebouncedSearch(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = debouncedSearch.trim();
    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }
    if (page > 1) {
      params.set("page", String(page));
    } else {
      params.delete("page");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [debouncedSearch, page]);

  const {
    data: response,
    isLoading,
    isError,
  } = useEditions(journalId || undefined, {
    page,
    page_size: PAGE_SIZE,
    search: debouncedSearch || undefined,
  });

  const editions = response?.data?.items || [];
  const totalItems = response?.data?.total || 0;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  const handleViewFile = (edition: Edition) => {
    if (!edition.file) return;
    setPreviewUrl(edition.file);
    setPreviewTitle(edition.name || edition.file.split("/").pop() || "fayl");
  };

  return (
    <>
      <PageBanner height={224}>
        <HeroTitle title="Nashrlar" />
      </PageBanner>

      <div className="relative -top-8 md:-top-10 lg:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:mb-8 md:flex-row">
            <div className="group focus-within:border-brand/50 hover:border-brand/40 relative w-full border border-zinc-200/80 bg-white transition-colors md:w-96 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-teal-500/50">
              <Search className="group-focus-within:text-brand absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400 transition-colors dark:group-focus-within:text-teal-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nomini izlash..."
                className="h-11 w-full bg-transparent pr-4 pl-10 text-sm text-zinc-700 outline-none placeholder:text-zinc-400 sm:h-12 dark:text-zinc-200"
              />
            </div>

            <div className="flex w-full items-center justify-between gap-2 text-xs text-zinc-500 sm:text-sm md:w-auto md:justify-end dark:text-zinc-400">
              <span className="font-medium tracking-wider text-zinc-400 uppercase md:hidden">
                Ma&apos;lumotlar:
              </span>
              <span className="rounded bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
                Jami: <b className="text-brand dark:text-emerald-400">{totalItems}</b> ta
              </span>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="aspect-3/4 w-full" />
              ))}
            </div>
          ) : isError ? (
            <EmptyState
              title="Xatolik yuz berdi"
              description="Ma'lumotlarni yuklashda muammo yuzaga keldi. Iltimos, qayta urinib ko'ring."
              className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            />
          ) : editions.length > 0 ? (
            <>
              <div className="flex flex-col gap-8">
                {groupByYear(editions).map(([year, items]) => (
                  <section key={year}>
                    <div className="mb-4 flex items-center gap-3">
                      <h2 className="font-ibm-sans text-brand text-lg font-bold sm:text-xl dark:text-teal-400">
                        {year}
                      </h2>
                      <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                      <span className="font-ibm-sans text-xs text-zinc-500 dark:text-zinc-400">
                        {items.length} ta
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-4">
                      {items.map((edition) => (
                        <EditionCard
                          key={edition.id}
                          edition={edition}
                          onViewFileClick={handleViewFile}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
              <Pagination page={page} setPage={setPage} totalPages={totalPages} />
            </>
          ) : (
            <EmptyState
              title="Nashrlar topilmadi"
              description={
                searchQuery
                  ? "Qidiruv bo'yicha hech qanday nashr topilmadi."
                  : "Hozircha nashrlar mavjud emas."
              }
              className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            />
          )}
        </div>
      </div>

      <FilePreviewModal
        isOpen={!!previewUrl}
        onClose={() => setPreviewUrl(null)}
        file={previewUrl}
        title={previewTitle}
      />
    </>
  );
};

export default Editions;
