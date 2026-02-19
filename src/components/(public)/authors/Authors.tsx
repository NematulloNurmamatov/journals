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

      <div className="relative -top-20">
        <div className="container mx-auto">
          {/* Search Header */}
          <div className="bg-white dark:bg-zinc-900 p-4 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Muallif nomini bilan izlash..."
                value={inputValue}
                onChange={handleSearch}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F8F8F8] dark:bg-zinc-800 border-none rounded-md text-sm outline-none focus:ring-1 focus:ring-primary dark:text-zinc-100"
              />
            </div>

            <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 self-end md:self-auto">
              <span>Jami: {pagination.total} ta</span>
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
              scroll={{ x: 960 }}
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