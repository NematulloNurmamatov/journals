'use client';

import { useState, useEffect } from 'react';
import { ArticleAccess, Language, PopularTag } from '@/constants/enums';
import { useArticles } from '@/lib/api/hooks';
import { ArticleListParams, ArticleSortField } from '@/types';
import { ArticleSkeleton, PageBanner, HeroTitle } from '@/components/shared';

import { MostReadArticleCard } from '../home/mostRead/MostReadArticleCard';
import { ArticleFilters } from './components/ArticleFilters';
import { ArticleSearchSort } from './components/ArticleSearchSort';
import { Pagination } from './components/Pagination';

const POPULAR_TAGS = Object.values(PopularTag);

const PAGE_SIZE = 10;

const Articles = () => {
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [accessTypes, setAccessTypes] = useState<ArticleAccess[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<(string | number)[]>([Language.ALL]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedStudyFields, setSelectedStudyFields] = useState<number[]>([]);
  const [sort, setSort] = useState<ArticleSortField>();
  const [page, setPage] = useState(1);

  // Search Debounce Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Query Parameters Construction
  const params: ArticleListParams = {
    page,
    page_size: PAGE_SIZE,
    article_title: debouncedSearch || undefined,
    sort,
    journal: 6,
    from_year: dateFrom ? parseInt(dateFrom) : undefined,
    to_year: dateTo ? parseInt(dateTo) : undefined,
    tags: selectedTags.length > 0 ? selectedTags.join(',') : undefined,
    language: selectedLangs.includes(Language.ALL) ? undefined : selectedLangs.join(','),
    access_type: accessTypes.length === 1 ? accessTypes[0] : undefined,
    studyfields: selectedStudyFields.length > 0 ? selectedStudyFields.join(',') : undefined,
  };

  const { data: response, isLoading, isError } = useArticles(params);
  const articles = response?.data?.items || [];
  const totalItems = response?.data?.total || 0;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  // Filter Handlers
  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
    setPage(1);
  };

  const handleAccessTypeToggle = (type: ArticleAccess) => {
    setAccessTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
    setPage(1);
  };

  const handleLangToggle = (lang: string | number) => {
    if (lang === Language.ALL) {
      setSelectedLangs([Language.ALL]);
    } else {
      setSelectedLangs(prev => {
        const withoutAll = prev.filter(l => l !== Language.ALL);
        if (prev.includes(lang)) {
          const next = withoutAll.filter(l => l !== lang);
          return next.length === 0 ? [Language.ALL] : next;
        } else {
          return [...withoutAll, lang];
        }
      });
    }
    setPage(1);
  };

  const toggleStudyField = (id: number) => {
    setSelectedStudyFields(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setAccessTypes([]);
    setSelectedLangs([Language.ALL]);
    setDateFrom('');
    setDateTo('');
    setSelectedTags([]);
    setSelectedStudyFields([]);
    setPage(1);
  };

  return (
    <>
      <PageBanner>
        <HeroTitle title="Maqolalar" />
        <p className="font-ibm-sans text-white/80 text-sm md:text-base">
          {`Jami: ${totalItems} ta`}
        </p>
      </PageBanner>
      <div className="relative -top-20">
        <div className="container mx-auto px-4 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-7 gap-5">

            <ArticleFilters
              accessTypes={accessTypes}
              handleAccessTypeToggle={handleAccessTypeToggle}
              selectedLangs={selectedLangs}
              handleLangToggle={handleLangToggle}
              dateFrom={dateFrom}
              setDateFrom={setDateFrom}
              dateTo={dateTo}
              setDateTo={setDateTo}
              selectedTags={selectedTags}
              toggleTag={toggleTag}
              clearFilters={clearFilters}
              selectedStudyFields={selectedStudyFields}
              toggleStudyField={toggleStudyField}
              popularTags={POPULAR_TAGS}
            />

            <section className="col-span-5">
              <ArticleSearchSort
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sort={sort}
                setSort={setSort}
              />

              {isLoading ? (
                <div className="flex flex-col gap-4">
                  {[...Array(5)].map((_, i) => (
                    <ArticleSkeleton key={i} />
                  ))}
                </div>
              ) : isError ? (
                <div className="bg-red-50 dark:bg-red-900/10 p-12 rounded-lg shadow-sm text-center border border-red-200 dark:border-red-900">
                  <p className="text-red-600 dark:text-red-400 font-medium">
                    Ma&apos;lumotlarni yuklashda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko&apos;ring.
                  </p>
                </div>
              ) : articles.length > 0 ? (
                <div className="flex flex-col gap-5">
                  {articles.map((article) => (
                    <MostReadArticleCard key={article.id} article={article} />
                  ))}
                </div>
              ) : (
                <div className="bg-white dark:bg-zinc-900 p-12 rounded-lg shadow-sm text-center border border-zinc-200 dark:border-zinc-800">
                  <p className="text-zinc-500">Hech qanday maqola topilmadi.</p>
                </div>
              )}

              <Pagination
                page={page}
                setPage={setPage}
                totalPages={totalPages}
              />
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Articles;
