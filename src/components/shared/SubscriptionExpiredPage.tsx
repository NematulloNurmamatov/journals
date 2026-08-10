"use client";

import { useTranslation } from "@/contexts/TranslationContext";

interface SubscriptionExpiredPageProps {
  hostname?: string;
}

export const SubscriptionExpiredPage = ({ hostname }: SubscriptionExpiredPageProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#F4F4F4] p-8 dark:bg-zinc-950">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF2F1] dark:bg-teal-900/30">
        <svg
          className="h-12 w-12 text-[#004953] dark:text-teal-400"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="19"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeLinecap="round"
            className="motion-safe:animate-[spin_8s_linear_infinite]"
          />
          <rect x="19" y="17" width="3.5" height="14" rx="1.25" fill="currentColor" />
          <rect x="25.5" y="17" width="3.5" height="14" rx="1.25" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {t("subscriptionExpired.title")}
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {t("subscriptionExpired.description")}
        </p>
      </div>

      {hostname && (
        <div className="flex items-center gap-2 rounded border border-zinc-200 bg-white px-3 py-1.5 dark:border-zinc-800 dark:bg-zinc-900">
          <span className="text-[11px] text-zinc-500 uppercase">
            {t("subscriptionExpired.hostnameLabel")}
          </span>
          <span className="font-ibm-mono text-xs text-zinc-700 dark:text-zinc-300">{hostname}</span>
        </div>
      )}
    </div>
  );
};
