"use client";

import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";

export const JOURNAL_TAB_IDS = ["asosiy", "muallif", "redaksiya", "etika"] as const;
export type JournalTabId = (typeof JOURNAL_TAB_IDS)[number];

export const JOURNAL_TABS: { id: JournalTabId; labelKey: string }[] = [
  { id: "asosiy", labelKey: "journal.tabs.main" },
  { id: "muallif", labelKey: "journal.tabs.author_rules" },
  { id: "redaksiya", labelKey: "journal.tabs.editorial" },
  { id: "etika", labelKey: "journal.tabs.ethics" },
];

interface JournalTabNavProps {
  activeTab: JournalTabId;
  onTabChange: (tab: JournalTabId) => void;
  className?: string;
}

export function JournalTabNav({ activeTab, onTabChange, className }: JournalTabNavProps) {
  const { t } = useTranslation();

  return (
    <div role="tablist" className={className}>
      {JOURNAL_TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "-mb-px min-w-0 border-b-2 px-2 py-2.5 text-sm transition-colors sm:px-4 sm:py-3 sm:text-base",
              isActive
                ? "border-primary dark:border-primary-500 bg-white font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                : "cursor-pointer border-[#C6C6C6] bg-gray-100 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300",
            )}
          >
            {t(tab.labelKey)}
          </button>
        );
      })}
    </div>
  );
}
