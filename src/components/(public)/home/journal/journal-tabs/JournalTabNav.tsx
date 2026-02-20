'use client';

import { cn } from '@/utils';
import { useTranslation } from '@/contexts/TranslationContext';

export const JOURNAL_TAB_IDS = ['asosiy', 'muallif', 'redaksiya'] as const;
export type JournalTabId = (typeof JOURNAL_TAB_IDS)[number];

export const JOURNAL_TABS: { id: JournalTabId; labelKey: string }[] = [
  { id: 'asosiy', labelKey: 'journal.tabs.main' },
  { id: 'muallif', labelKey: 'journal.tabs.author_rules' },
  { id: 'redaksiya', labelKey: 'journal.tabs.editorial' },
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
              'min-w-0 px-2 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition-colors border-b-2 -mb-px',
              isActive
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold border-primary dark:border-primary-500'
                : 'border-[#C6C6C6] cursor-pointer text-zinc-500 dark:text-zinc-400 bg-gray-100 hover:text-zinc-700 dark:hover:text-zinc-300'
            )}
          >
            {t(tab.labelKey)}
          </button>
        );
      })}
    </div>
  );
}
