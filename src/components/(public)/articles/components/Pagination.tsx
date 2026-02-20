'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/utils';

interface PaginationProps {
    page: number;
    setPage: (page: number) => void;
    totalPages: number;
}

export const Pagination: React.FC<PaginationProps> = ({ page, setPage, totalPages }) => {
    if (totalPages <= 1) return null;

    return (
        <div className="mt-8 bg-white dark:bg-zinc-900 p-3 sm:p-4 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-0.5 sm:gap-1">
            <button
                disabled={page === 1}
                onClick={() => setPage(Math.max(1, page - 1))}
                className="p-1.5 sm:p-2 text-zinc-400 hover:text-zinc-600 disabled:opacity-30 disabled:hover:bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-md transition-colors"
            >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {[...Array(totalPages)].map((_, i) => {
                const p = i + 1;
                // Show current, first, last, and neighbors
                if (p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1)) {
                    return (
                        <button
                            key={p}
                            onClick={() => setPage(p)}
                            className={cn(
                                "min-w-[32px] sm:min-w-[40px] h-8 sm:h-10 rounded-md text-xs sm:text-sm font-bold transition-all border",
                                page === p
                                    ? "bg-[#054C54] border-[#054C54] text-white shadow-md shadow-[#054C54]/20"
                                    : "border-zinc-100 dark:border-zinc-800 text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800"
                            )}
                        >
                            {p}
                        </button>
                    );
                }
                if (p === page - 2 || p === page + 2) {
                    return <span key={p} className="px-1 text-zinc-300">...</span>;
                }
                return null;
            })}

            <button
                disabled={page === totalPages}
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                className="p-2 text-zinc-400 hover:text-zinc-600 disabled:opacity-30 disabled:hover:bg-transparent hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-md transition-colors"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
};
