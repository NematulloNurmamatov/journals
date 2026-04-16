"use client";

import { Star } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

type Distribution = Record<number, number>;

interface RatingSummaryProps {
  avg: number;
  total: number;
  distribution: Distribution;
}

const StarRow = ({ value, max = 5 }: { value: number; max?: number }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: max }).map((_, i) => {
      const filled = i + 1 <= Math.floor(value);
      const half = !filled && i + 1 - value <= 0.5 && i + 1 - value > 0;
      return (
        <span key={i} className="relative inline-block h-4 w-4">
          <Star className="absolute inset-0 h-4 w-4 text-zinc-300" />
          {(filled || half) && (
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: half ? "50%" : "100%" }}
            >
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            </span>
          )}
        </span>
      );
    })}
  </div>
);

export function RatingSummary({ avg, total, distribution }: RatingSummaryProps) {
  const { t } = useTranslation();
  const maxBar = Math.max(1, ...Object.values(distribution));

  return (
    <div className="flex items-center gap-6">
      <div className="flex shrink-0 flex-col items-center">
        <span className="font-ibm-sans text-4xl font-bold text-zinc-900 sm:text-5xl dark:text-zinc-100">
          {avg.toFixed(1)}
        </span>
        <div className="mt-2">
          <StarRow value={avg} />
        </div>
        <span className="font-ibm-sans mt-1 text-sm text-zinc-500">
          {total} {t("articles.reviews.countSuffix")}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {[5, 4, 3, 2, 1].map((star) => {
          const pct = ((distribution[star] || 0) / maxBar) * 100;
          return (
            <div key={star} className="flex items-center gap-3">
              <span className="font-ibm-sans w-4 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                {star}
              </span>
              <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="from-primary to-brand absolute inset-y-0 left-0 rounded-full bg-gradient-to-r"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
