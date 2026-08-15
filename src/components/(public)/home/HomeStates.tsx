"use client";

import { Skeleton } from "@/components/shared";
import { useTranslation } from "@/contexts/TranslationContext";

/**
 * Loading and error screens shared by every home-page variant. A variant is free to render
 * its own instead, but reusing these keeps the two designs behaving the same while data is
 * missing — the part users notice least and regressions hide in longest.
 */
export function HomeSkeleton() {
  return (
    <div className="min-h-screen bg-[#F4F4F4] pt-16 pb-20 dark:bg-zinc-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
          <div className="col-span-1 space-y-4">
            <Skeleton className="h-96 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
          <div className="col-span-1 space-y-6 lg:col-span-3">
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeError() {
  const { t } = useTranslation();

  return (
    <div className="bg-brand-foreground flex min-h-screen items-center justify-center">
      <div className="mx-4 rounded-lg bg-white p-8 text-center shadow-lg dark:bg-zinc-900">
        <p className="mb-2 font-medium text-red-500">{t("error.loadError")}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-brand font-medium hover:underline"
        >
          {t("error.refreshPage")}
        </button>
      </div>
    </div>
  );
}
