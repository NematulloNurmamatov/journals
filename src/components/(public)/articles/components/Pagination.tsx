"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
}

export const Pagination: React.FC<PaginationProps> = ({ page, setPage, totalPages }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-8 flex items-center justify-center gap-0.5 rounded-lg border border-zinc-200 bg-white p-3 shadow-sm sm:gap-1 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <button
        disabled={page === 1}
        onClick={() => setPage(Math.max(1, page - 1))}
        className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-600 disabled:opacity-30 disabled:hover:bg-transparent sm:p-2 dark:hover:bg-zinc-800"
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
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
                "h-8 min-w-[32px] rounded-md border text-xs font-bold transition-all sm:h-10 sm:min-w-[40px] sm:text-sm",
                page === p
                  ? "border-[#054C54] bg-[#054C54] text-white shadow-md shadow-[#054C54]/20"
                  : "border-zinc-100 text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800",
              )}
            >
              {p}
            </button>
          );
        }
        if (p === page - 2 || p === page + 2) {
          return (
            <span key={p} className="px-1 text-zinc-300">
              ...
            </span>
          );
        }
        return null;
      })}

      <button
        disabled={page === totalPages}
        onClick={() => setPage(Math.min(totalPages, page + 1))}
        className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-600 disabled:opacity-30 disabled:hover:bg-transparent dark:hover:bg-zinc-800"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
};
