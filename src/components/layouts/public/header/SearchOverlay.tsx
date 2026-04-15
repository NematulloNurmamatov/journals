"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, Loader2, FileText, ArrowRight } from "lucide-react";
import { cn } from "@/utils";
import { useArticles } from "@/lib/api/hooks";
import { useAppSelector } from "@/redux";
import { getJournalId } from "@/redux/selectors/useJournalSelector";
import { useTranslation } from "@/contexts/TranslationContext";
import { getLocalizedContent } from "@/utils/formatters";
import { Article } from "@/types";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const ARTICLES_PATH = "/articles";
const DEBOUNCE_MS = 300;

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const router = useRouter();
  const { locale, t } = useTranslation();
  const journalId = useAppSelector(getJournalId);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [query]);

  const {
    data: response,
    isLoading,
    isFetching,
  } = useArticles({
    journal: journalId || undefined,
    article_title: debouncedQuery || undefined,
    page_size: 8,
  });

  const articles: Article[] = debouncedQuery ? response?.data?.items || [] : [];
  const loading = debouncedQuery ? isLoading || isFetching : false;

  const goToArticles = () => {
    const trimmed = query.trim();
    const url = trimmed ? `${ARTICLES_PATH}?q=${encodeURIComponent(trimmed)}` : ARTICLES_PATH;
    router.push(url);
    onClose();
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
      setQuery("");
      setDebouncedQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") goToArticles();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[10vh] md:px-0">
      <div
        className="animate-in fade-in absolute inset-0 bg-zinc-900/60 backdrop-blur-sm duration-300"
        onClick={onClose}
      />

      <div
        className={cn(
          "animate-in zoom-in-95 slide-in-from-top-4 relative w-full max-w-2xl overflow-hidden border-x-0 border-t-0 border-zinc-200 bg-white shadow-2xl duration-300 md:rounded-xl md:border dark:border-zinc-800 dark:bg-zinc-900",
          "flex h-full max-h-[100dvh] flex-col md:h-auto md:max-h-[80vh]",
          "mt-[-10vh] md:mt-0",
        )}
        onKeyDown={handleKeyDown}
      >
        <div className="flex shrink-0 items-center border-b px-3 md:px-4 dark:border-zinc-800">
          <Search className="h-5 w-5 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            className="h-16 flex-1 border-none bg-transparent px-2 text-base text-zinc-900 placeholder:text-zinc-500 focus:ring-0 focus:outline-none md:h-14 md:px-3 md:text-lg dark:text-zinc-100"
            placeholder={t("searchOverlay.placeholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {loading && <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />}
          <button
            onClick={onClose}
            className="ml-2 rounded-lg p-2 transition-colors hover:bg-zinc-100 md:ml-3 dark:hover:bg-zinc-800"
          >
            <X className="h-5 w-5 text-zinc-400" />
          </button>
        </div>

        <div className="scrollbar-hide flex-1 overflow-x-hidden overflow-y-auto">
          {!debouncedQuery && (
            <div className="p-8 text-center">
              <div className="bg-primary/5 border-primary/10 mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border">
                <Search className="text-primary/60 h-6 w-6" />
              </div>
              <h3 className="mb-1 font-medium text-zinc-900 dark:text-zinc-100">
                {t("searchOverlay.title")}
              </h3>
              <p className="mx-auto max-w-xs text-sm text-zinc-500">
                {t("searchOverlay.description")}
              </p>
            </div>
          )}

          {debouncedQuery && !loading && articles.length === 0 && (
            <div className="p-10 text-center text-sm text-zinc-500">
              {t("searchOverlay.noResults").replace("{query}", debouncedQuery)}
            </div>
          )}

          {articles.length > 0 && (
            <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {articles.map((article) => {
                const title = getLocalizedContent(article.name, locale);
                return (
                  <li key={article.id}>
                    <Link
                      href={`${ARTICLES_PATH}/${article.id}`}
                      onClick={onClose}
                      className="hover:bg-primary/5 flex items-start gap-3 px-4 py-3 transition-colors"
                    >
                      <div className="bg-primary/10 text-primary mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-ibm-sans line-clamp-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {title}
                        </p>
                        {article.co_authors?.length > 0 && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">
                            {article.co_authors.map((a) => a.full_name).join(", ")}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-zinc-300" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}

          {articles.length > 0 && (
            <button
              onClick={goToArticles}
              className="text-primary hover:bg-primary/5 w-full border-t border-zinc-100 px-4 py-3 text-center text-sm font-medium dark:border-zinc-800"
            >
              {t("searchOverlay.viewAll").replace("{query}", debouncedQuery)}
            </button>
          )}
        </div>

      
      </div>
    </div>
  );
}
