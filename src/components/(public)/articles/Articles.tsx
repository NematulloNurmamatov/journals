'use client';

import { useState, useEffect } from 'react';
import { ArticleAccess, Language, PopularTag } from '@/constants/enums';
import { useArticles } from '@/lib/api/hooks';
import { ArticleListParams, ArticleSortField } from '@/types';
import { ArticleSkeleton, PageBanner, HeroTitle, EmptyState } from '@/components/shared';
import { SlidersHorizontal, X } from 'lucide-react';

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
  const [isFilterOpen, setIsFilterOpen] = useState(false);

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

  const hasActiveFilters =
    accessTypes.length > 0 ||
    (selectedLangs.length > 0 && !(selectedLangs.length === 1 && selectedLangs[0] === Language.ALL)) ||
    selectedStudyFields.length > 0 ||
    !!dateFrom || !!dateTo ||
    selectedTags.length > 0;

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

  const filterProps = {
    accessTypes,
    handleAccessTypeToggle,
    selectedLangs,
    handleLangToggle,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    selectedTags,
    toggleTag,
    clearFilters,
    selectedStudyFields,
    toggleStudyField,
    popularTags: POPULAR_TAGS,
  };

  return (
    <>
      <PageBanner>
        <HeroTitle title="Maqolalar" />
        <p className="font-ibm-sans text-white/80 text-sm md:text-base">
          {`Jami: ${totalItems} ta`}
        </p>
      </PageBanner>

      <div className="relative -top-8 md:-top-20">
        <div className="container mx-auto px-4 lg:px-8 relative z-20">

          {/* Mobile filter toggle button */}
          <div className="md:hidden mb-3 flex items-center gap-2">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white text-brand text-sm font-medium shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtrlar
              {hasActiveFilters && (
                <span className="ml-1 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {[accessTypes.length > 0, selectedStudyFields.length > 0, !!dateFrom, !!dateTo, selectedTags.length > 0].filter(Boolean).length}
                </span>
              )}
            </button>
          </div>

          {/* Mobile filter overlay */}
          {isFilterOpen && (
            <div className="md:hidden fixed inset-0 z-50 flex">
              {/* Backdrop */}
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setIsFilterOpen(false)}
              />
              {/* Drawer */}
              <div className="relative ml-auto w-[85vw] max-w-sm h-full bg-white overflow-y-auto shadow-xl">
                <div className="flex items-center justify-between px-4 py-3 border-b sticky top-0 bg-white z-10">
                  <span className="font-semibold text-brand">Filtrlar</span>
                  <button onClick={() => setIsFilterOpen(false)}>
                    <X className="w-5 h-5 text-zinc-500" />
                  </button>
                </div>
                <ArticleFilters {...filterProps} />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-7 gap-5">
            {/* Desktop sidebar filters */}
            <div className="hidden md:block md:col-span-2">
              <ArticleFilters {...filterProps} />
            </div>

            <section className="col-span-1 md:col-span-5">
              <ArticleSearchSort
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sort={sort}
                setSort={setSort}
              />

              {isLoading ? (
                <div className="flex flex-col gap-3 sm:gap-4">
                  {[...Array(4)].map((_, i) => (
                    <ArticleSkeleton key={i} />
                  ))}
                </div>
              ) : isError ? (
                <EmptyState
                  title="Xatolik yuz berdi"
                  description="Ma'lumotlarni yuklashda muammo yuzaga keldi. Iltimos, internet aloqasini tekshiring yoki qayta urinib ko'ring."
                  className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
                  action={
                    <button
                      onClick={() => window.location.reload()}
                      className="px-6 py-2 bg-brand text-white font-medium rounded hover:bg-brand/90 transition-colors"
                    >
                      Qayta urinish
                    </button>
                  }
                />
              ) : articles.length > 0 ? (
                <div className="flex flex-col gap-3 sm:gap-4">
                  {articles.map((article) => (
                    <MostReadArticleCard key={article.id} article={article} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Maqolalar topilmadi"
                  description={hasActiveFilters || searchQuery
                    ? "Tanlangan filtrlar yoki qidiruv bo'yicha hech qanday maqola topilmadi."
                    : "Hozircha ushbu bo'limda maqolalar mavjud emas."
                  }
                  className="bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
                  action={(hasActiveFilters || searchQuery) && (
                    <button
                      onClick={clearFilters}
                      className="px-6 py-2 border-2 border-brand text-brand font-medium hover:bg-brand hover:text-white transition-all"
                    >
                      Filtrlarni tozalash
                    </button>
                  )}
                />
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
