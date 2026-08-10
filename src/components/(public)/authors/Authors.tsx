"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { useAuthorListQuery } from "@/lib/api/hooks";
import { TableComponent } from "@/components/table";
import { PageBanner, HeroTitle } from "@/components/shared";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { useColumns } from "./components";

const Authors = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const journalId = useAppSelector(getJournalId);
  const initialQuery = searchParams.get("q") ?? "";
  const initialPage = Math.max(1, Number(searchParams.get("page")) || 1);
  const [inputValue, setInputValue] = useState(initialQuery);

  const {
    resData: authors,
    isLoading,
    pagination,
    setPage,
    setPageSize,
    setName,
    setJournalId,
  } = useAuthorListQuery({
    page: initialPage,
    page_size: 10,
    name: initialQuery || undefined,
    journal_id: journalId || undefined,
  });

  useEffect(() => {
    setJournalId(journalId || undefined);
  }, [journalId, setJournalId]);

  useEffect(() => {
    setInputValue(initialQuery);
    setName(initialQuery);
  }, [initialQuery, setName]);

  useEffect(() => {
    setPage(initialPage);
  }, [initialPage, setPage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      const trimmed = inputValue.trim();
      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (pagination.page > 1) {
      params.set("page", String(pagination.page));
    } else {
      params.delete("page");
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pagination.page]);

  const columns = useColumns({ pagination });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setName(value);
  };

  return (
    <>
      <PageBanner height={224}>
        <HeroTitle title={t("authors.title")} />
      </PageBanner>

      <div className="relative -top-8 lg:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Search Header */}
          <div className="mb-6 flex flex-col items-center justify-between gap-4 sm:mb-8 md:flex-row">
            <div className="group focus-within:border-brand/50 hover:border-brand/40 relative w-full border border-zinc-200/80 bg-white transition-colors md:w-96 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-within:border-teal-500/50">
              <Search className="group-focus-within:text-brand absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400 transition-colors dark:group-focus-within:text-teal-400" />
              <input
                type="text"
                placeholder={t("authors.searchPlaceholder")}
                value={inputValue}
                onChange={handleSearch}
                className="h-11 w-full bg-transparent pr-4 pl-10 text-sm text-zinc-700 outline-none placeholder:text-zinc-400 sm:h-12 dark:text-zinc-200"
              />
            </div>

            <div className="flex w-full items-center justify-between gap-2 text-xs text-zinc-500 sm:text-sm md:w-auto md:justify-end dark:text-zinc-400">
              <span className="rounded bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
                {t("authors.totalCount").replace("{count}", String(pagination.total))}
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="border border-zinc-100 bg-white">
            <TableComponent
              data={authors}
              columns={columns}
              isLoading={isLoading}
              pagination={pagination}
              setPage={setPage}
              setPageSize={setPageSize}
              rowKey="id"
              tableClassName="w-full"
              emptyStateTitle="Mualliflar topilmadi"
              emptyStateDescription="Hozircha mualliflar ro'yxati bo'sh"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Authors;
