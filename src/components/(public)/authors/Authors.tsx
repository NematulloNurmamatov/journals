"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useAuthorListQuery } from "@/lib/api/hooks";
import { TableComponent } from "@/components/table";
import { PageBanner, HeroTitle } from "@/components/shared";
import { useColumns } from "./components";

const Authors = () => {
  const [inputValue, setInputValue] = useState("");

  const {
    resData: authors,
    isLoading,
    pagination,
    setPage,
    setPageSize,
    setName,
  } = useAuthorListQuery({ page_size: 10 });

  const columns = useColumns({ pagination });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setName(value);
  };

  return (
    <>
      <PageBanner>
        <HeroTitle title="Mualliflar" />
      </PageBanner>

      <div className="relative -top-8 md:-top-20">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Search Header */}
          <div className="mb-5 flex flex-col items-center justify-between gap-4 border border-zinc-100 bg-white px-3.5 py-4 shadow-sm sm:px-5 md:flex-row dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative w-full md:w-96">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Muallif nomi bilan izlash..."
                value={inputValue}
                onChange={handleSearch}
                className="focus:ring-primary w-full rounded border border-zinc-200 bg-zinc-50 py-2.5 pr-4 pl-10 text-sm transition-all outline-none focus:ring-1 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            <div className="flex w-full items-center justify-between gap-2 text-xs text-zinc-500 sm:text-sm md:w-auto md:justify-end dark:text-zinc-400">
              <span className="font-medium tracking-wider text-zinc-400 uppercase md:hidden">
                Ma'lumotlar:
              </span>
              <span className="rounded bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
                Jami: <b className="text-brand dark:text-emerald-400">{pagination.total}</b> ta
              </span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900">
            <TableComponent
              data={authors}
              columns={columns}
              isLoading={isLoading}
              pagination={pagination}
              setPage={setPage}
              setPageSize={setPageSize}
              rowKey="id"
              scroll={{ x: 820 }}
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
