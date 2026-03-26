'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Search, Menu, X } from 'lucide-react';
import { cn } from '@/utils';
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher, ThemeColorPicker, UserProfileDropdown } from '@/components/shared';
import { LoginButton } from '@/components/auth/LoginButton';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { GLOBAL_JOURNAL_ID } from '@/constants';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';

const NAV_LINKS = [
  { href: '/', label: 'Bosh sahifa' },
  { href: '/articles', label: 'Maqolalar' },
  { href: '/publications', label: 'Nashrlar' },
  { href: '/authors', label: 'Mualliflar' },
  { href: '/news', label: 'Yangiliklar' },
] as const;

export function HeaderMainNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const { data: journalResponse, isLoading } = useJournalDetail(GLOBAL_JOURNAL_ID);
  const { locale } = useTranslation();

  const journalData = journalResponse?.data;

  const journalName = journalData?.name
    ? getLocalizedContent(journalData.name, locale).toUpperCase()
    : "-";

  return (
    <div className="container mx-auto px-4 md:px-0">
      <div className="flex items-center justify-between py-2 md:py-4">
        <Link
          href="/"
          className="font-ibm-sans-condensed font-semibold text-zinc-900 dark:text-zinc-100 shrink-0 max-w-50 md:max-w-86.25 text-xs md:text-base leading-tight md:leading-5.5"
        >
          {isLoading ? "..." : journalName}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive =
              href === '/' ? pathname === '/' : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'relative px-3 xl:px-4 py-3 font-ibm-sans text-sm xl:text-[16px] leading-5.5 tracking-normal transition-colors',
                  isActive
                    ? 'font-semibold text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800'
                    : 'font-normal text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                )}
              >
                {label}
                {isActive && (
                  <span
                    className="absolute top-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </Link>
            );
          })}
          <span
            className="w-px h-6 bg-zinc-300 dark:bg-zinc-600 mx-2"
            aria-hidden
          />
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full"
              aria-label="Bildirishnomalar"
            >
              <Bell size={20} className="text-primary" />
            </button>
            <button
              type="button"
              className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full"
              aria-label="Qidiruv"
            >
              <Search size={20} className="text-primary" />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <MobileNav pathname={pathname} isAuthenticated={isAuthenticated} />
        </div>
      </div>
    </div>
  );
}

function MobileNav({ pathname, isAuthenticated }: { pathname: string, isAuthenticated: boolean }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 -mr-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
        aria-label="Menu"
      >
        <Menu className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-100 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-[80%] max-w-[320px] bg-white dark:bg-zinc-900 shadow-xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between p-4 border-b dark:border-zinc-800">
              <span className="font-semibold text-lg">Menu</span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b dark:border-zinc-800 flex flex-col gap-4">
              {/* User Actions */}
              <div className="flex items-center justify-between">
                {isAuthenticated ? (
                  <UserProfileDropdown />
                ) : (
                  <LoginButton />
                )}
              </div>
              <div className="flex items-center justify-between">
                <LanguageSwitcher
                  iconClassName="text-primary"
                  className="font-ibm-sans text-[16px] leading-5.5"
                  popupAlign="left"
                />
                <div className="flex items-center gap-1">
                  <ThemeColorPicker />
                  <button
                    type="button"
                    className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full"
                    aria-label="Bildirishnomalar"
                  >
                    <Bell size={20} className="text-primary" />
                  </button>
                  <button
                    type="button"
                    className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full"
                    aria-label="Qidiruv"
                  >
                    <Search size={20} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {NAV_LINKS.map(({ href, label }) => {
                const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-lg transition-colors',
                      isActive
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    )}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
