"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { ArticleAccess, Language, PopularTag } from "@/constants/enums";
import { useArticles } from "@/lib/api/hooks";
import { ArticleListParams, ArticleSortField, Article } from "@/types";
import { useTranslation } from "@/contexts/TranslationContext";
import {
  ArticleSkeleton,
  PageBanner,
  HeroTitle,
  EmptyState,
  FilePreviewModal,
} from "@/components/shared";
import { SlidersHorizontal, X } from "lucide-react";

import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { MostReadArticleCard } from "../home/mostRead/MostReadArticleCard";
import { ArticleFilters } from "./components/ArticleFilters";
import { ArticleSearchSort } from "./components/ArticleSearchSort";
import { Pagination } from "./components/Pagination";
import { useArticleFilePreview } from "./hooks/useArticleFilePreview";

const POPULAR_TAGS = Object.values(PopularTag);

const PAGE_SIZE = 10;

const Articles = () => {
  const { t } = useTranslation();
  const journalId = useAppSelector(getJournalId);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialPage = Math.max(1, Number(searchParams.get("page")) || 1);

  // Filters State
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [accessTypes, setAccessTypes] = useState<ArticleAccess[]>([]);
  const [selectedLangs, setSelectedLangs] = useState<(string | number)[]>([Language.ALL]);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedStudyFields, setSelectedStudyFields] = useState<number[]>([]);
  const [sort, setSort] = useState<ArticleSortField>();
  const [page, setPage] = useState(initialPage);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Search Debounce Logic
  useEffect(() => {
    if (searchQuery === debouncedSearch) return;
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, debouncedSearch]);

  // Sync URL → state (when navigating to same page with new ?q=)
  useEffect(() => {
    setSearchQuery(initialQuery);
    setDebouncedSearch(initialQuery);
  }, [initialQuery]);

  // Sync URL → page state
  useEffect(() => {
    setPage(initialPage);
  }, [initialPage]);

  // Sync search query + page to URL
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

  // Query Parameters Construction
  const params: ArticleListParams = {
    page,
    page_size: PAGE_SIZE,
    article_title: debouncedSearch || undefined,
    sort,
    journal: journalId || undefined,
    from_year: dateFrom ? parseInt(dateFrom) : undefined,
    to_year: dateTo ? parseInt(dateTo) : undefined,
    tags: selectedTags.length > 0 ? selectedTags.join(",") : undefined,
    language: selectedLangs.includes(Language.ALL) ? undefined : selectedLangs.join(","),
    access_type: accessTypes.length === 1 ? accessTypes[0] : undefined,
    studyfields: selectedStudyFields.length > 0 ? selectedStudyFields.join(",") : undefined,
  };

  const { data: response, isLoading, isError } = useArticles(params);
  const articles = response?.data?.items || [];

  const { handleViewFile, previewModalProps } = useArticleFilePreview();
  const totalItems = response?.data?.total || 0;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  const hasActiveFilters =
    accessTypes.length > 0 ||
    (selectedLangs.length > 0 &&
      !(selectedLangs.length === 1 && selectedLangs[0] === Language.ALL)) ||
    selectedStudyFields.length > 0 ||
    !!dateFrom ||
    !!dateTo ||
    selectedTags.length > 0;

  // Filter Handlers
  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
    setPage(1);
  };

  const handleAccessTypeToggle = (type: ArticleAccess) => {
    setAccessTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
    setPage(1);
  };

  const handleLangToggle = (lang: string | number) => {
    if (lang === Language.ALL) {
      setSelectedLangs([Language.ALL]);
    } else {
      setSelectedLangs((prev) => {
        const withoutAll = prev.filter((l) => l !== Language.ALL);
        if (prev.includes(lang)) {
          const next = withoutAll.filter((l) => l !== lang);
          return next.length === 0 ? [Language.ALL] : next;
        } else {
          return [...withoutAll, lang];
        }
      });
    }
    setPage(1);
  };

  const toggleStudyField = (id: number) => {
    setSelectedStudyFields((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setAccessTypes([]);
    setSelectedLangs([Language.ALL]);
    setDateFrom("");
    setDateTo("");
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
        <HeroTitle title={t("header.nav.articles")} />
        <p className="font-ibm-sans text-sm text-white/80 md:text-base">
          {t("articles.totalCount").replace("{count}", String(totalItems))}
        </p>
      </PageBanner>

      <div className="relative -top-8 md:-top-20">
        <div className="relative z-20 container mx-auto px-4 lg:px-8">
          {/* Mobile filter toggle button */}
          <div className="mb-3 flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="text-brand flex items-center gap-2 bg-white px-4 py-2 text-sm font-medium shadow-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {t("articles.filter")}
              {hasActiveFilters && (
                <span className="bg-brand ml-1 flex h-5 w-5 items-center justify-center rounded-full text-xs text-white">
                  {
                    [
                      accessTypes.length > 0,
                      selectedStudyFields.length > 0,
                      !!dateFrom,
                      !!dateTo,
                      selectedTags.length > 0,
                    ].filter(Boolean).length
                  }
                </span>
              )}
            </button>
          </div>

          {/* Mobile filter overlay */}
          {isFilterOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              {/* Backdrop */}
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setIsFilterOpen(false)}
              />
              {/* Drawer */}
              <div className="relative ml-auto h-full w-[85vw] max-w-sm overflow-y-auto bg-white shadow-xl">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-4 py-3">
                  <span className="text-brand font-semibold">{t("articles.filter")}</span>
                  <button onClick={() => setIsFilterOpen(false)}>
                    <X className="h-5 w-5 text-zinc-500" />
                  </button>
                </div>
                <ArticleFilters {...filterProps} />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 md:grid-cols-7">
            {/* Desktop sidebar filters */}
            <div className="hidden md:col-span-2 md:block">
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
                  title={t("error.title")}
                  description={t("articles.errorLoading")}
                  className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                  action={
                    <button
                      onClick={() => window.location.reload()}
                      className="bg-brand hover:bg-brand/90 rounded px-6 py-2 font-medium text-white transition-colors"
                    >
                      {t("error.retry")}
                    </button>
                  }
                />
              ) : articles.length > 0 ? (
                <div className="flex flex-col gap-3 sm:gap-4">
                  {articles.map((article: Article) => (
                    <MostReadArticleCard
                      key={article.id}
                      article={article}
                      onViewFileClick={() => handleViewFile(article)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Maqolalar topilmadi"
                  description={
                    hasActiveFilters || searchQuery
                      ? "Tanlangan filtrlar yoki qidiruv bo'yicha hech qanday maqola topilmadi."
                      : "Hozircha ushbu bo'limda maqolalar mavjud emas."
                  }
                  className="border border-zinc-100 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                  action={
                    (hasActiveFilters || searchQuery) && (
                      <button
                        onClick={clearFilters}
                        className="border-brand text-brand hover:bg-brand border-2 px-6 py-2 font-medium transition-all hover:text-white"
                      >
                        Filtrlarni tozalash
                      </button>
                    )
                  }
                />
              )}

              <Pagination page={page} setPage={setPage} totalPages={totalPages} />
            </section>
          </div>
        </div>
      </div>

      <FilePreviewModal {...previewModalProps} />
    </>
  );
};

export default Articles;
