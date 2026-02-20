'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useAuthorListQuery } from '@/lib/api/hooks';
import { TableComponent } from '@/components/table';
import { PageBanner, HeroTitle } from '@/components/shared';
import { useColumns } from './components';

const Authors = () => {
  const [inputValue, setInputValue] = useState('');

  const {
    resData: authors,
    isLoading,
    pagination,
    setPage,
    setPageSize,
    setName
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
          <div className="bg-white dark:bg-zinc-900 px-3.5 py-4 sm:px-5 mb-5 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm border border-zinc-100 dark:border-zinc-800">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Muallif nomi bilan izlash..."
                value={inputValue}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-sm outline-none focus:ring-1 focus:ring-primary dark:text-zinc-100 transition-all"
              />
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 w-full md:w-auto justify-between md:justify-end">
              <span className="md:hidden font-medium text-zinc-400 uppercase tracking-wider">Ma'lumotlar:</span>
              <span className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded">Jami: <b className="text-brand dark:text-emerald-400">{pagination.total}</b> ta</span>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-zinc-900 overflow-hidden border border-zinc-100 dark:border-zinc-800">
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