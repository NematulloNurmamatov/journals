'use client';

import React from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { ArticleSortField } from '@/types';
import { useTranslation } from '@/contexts/TranslationContext';

interface ArticleSearchSortProps {
    searchQuery: string;
    setSearchQuery: (val: string) => void;
    sort: ArticleSortField | undefined;
    setSort: (val: ArticleSortField) => void;
}

export const ArticleSearchSort: React.FC<ArticleSearchSortProps> = ({
    searchQuery,
    setSearchQuery,
    sort,
    setSort
}) => {
    const { t } = useTranslation();

    const sortOptions: { value: ArticleSortField; label: string }[] = [
        { value: '-publication_date', label: t('articles.sortOptions.date') },
        { value: '-views_count', label: t('articles.sortOptions.views') },
        { value: '-rating_sum', label: t('articles.sortOptions.rating') },
    ];

    const activeLabel = sortOptions.find(op => op.value === sort)?.label || sortOptions[0].label;

    return (
        <div className="bg-white p-4 mb-2.5 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-120">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 w-4 h-4" />
                <input
                    type="text"
                    placeholder={t('articles.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-brand/5 border-none text-base outline-none focus:ring-1 focus:ring-brand/50 text-brand"
                />
            </div>

            <div className="flex items-center gap-2 text-base text-brand self-end md:self-auto">
                <span className="font-ibm-sans">{t('articles.sort')}:</span>
                <div className="relative group/sort">
                    <button className="flex items-center gap-2 font-medium text-brand border px-4 py-2 bg-brand-foreground hover:bg-brand/5 cursor-pointer transition-colors">
                        {activeLabel}
                        <ChevronDown className="w-4 h-4 transition-transform group-hover/sort:rotate-180" />
                    </button>
                    <div className="absolute right-0 top-full mt-1 min-w-60 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl opacity-0 invisible group-hover/sort:opacity-100 group-hover/sort:visible transition-all z-50 overflow-hidden">
                        {sortOptions.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setSort(option.value)}
                                className="cursor-pointer w-full px-4 py-2.5 text-left text-sm hover:bg-brand/5 transition-colors"
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
