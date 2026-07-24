'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/utils';
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LanguageSwitcher, ThemeColorPicker, UserProfileDropdown, NotificationDropdown, SubmitArticleButton } from '@/components/shared';
import { LoginButton } from '@/components/auth/LoginButton';
import { useJournalDetail } from '@/lib/api/hooks/useJournal';
import { useTranslation } from '@/contexts/TranslationContext';
import { getLocalizedContent } from '@/utils/formatters';
import { ArticleAccess } from '@/constants/enums';
import { SearchOverlay } from './SearchOverlay';
import { getAboutNavItems } from '@/components/(public)/about/aboutNav';

type NavChild = { href: string; label: string };
type NavItem = { href: string; label: string; children?: NavChild[] };

const isChildActive = (children: NavChild[], pathname: string) =>
  children.some((c) => pathname.startsWith(c.href));

export function HeaderMainNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const { data: journalResponse, isLoading } = useJournalDetail();
  const { t, locale } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  const navLinks: NavItem[] = [
    { href: '/', label: t('header.nav.home') },
    {
      href: '/about',
      label: t('header.nav.aboutJournal'),
      children: getAboutNavItems(t),
    },
    { href: '/articles', label: t('header.nav.articles') },
    { href: '/editions', label: t('header.nav.editions') },
    { href: '/authors', label: t('header.nav.authors') },
    { href: '/news', label: t('header.nav.news') },
  ];

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const journalData = journalResponse?.data?.journal;

  const journalName = journalData?.name
    ? getLocalizedContent(journalData.name, locale).toUpperCase()
    : "-";

  return (
    <div className="container mx-auto px-4 lg:px-8">
      <div className="flex items-center justify-between py-2 md:py-4">
        <Link
          href="/"
          className="font-ibm-sans-condensed font-semibold text-zinc-900 dark:text-zinc-100 shrink-0 max-w-50 md:max-w-86.25 text-xs md:text-base leading-tight md:leading-5.5"
        >
          {isLoading ? "..." : journalName}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0">
          {navLinks.map((item) => {
            if (item.children) {
              return <NavDropdown key={item.href} item={item} pathname={pathname} />;
            }
            const { href, label } = item;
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
            {isAuthenticated && <NotificationDropdown />}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="group relative flex items-center gap-2 rounded-full border border-zinc-200 p-1.5 pr-2.5 transition-all hover:bg-zinc-100 active:scale-95 dark:border-zinc-800 dark:hover:bg-zinc-800"
              aria-label={t('common.search')}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <Search size={18} />
              </div>
              <div className="hidden items-center gap-1 xl:flex">
                <span className="text-zinc-400 text-xs font-medium">{t('common.search')}</span>
                <kbd className="flex items-center gap-1 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-bold text-zinc-400 shadow-xs dark:border-zinc-700 dark:bg-zinc-900">
                  <span className="text-[12px]">⌘</span>K
                </kbd>
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
            aria-label={t('common.search')}
          >
            <Search className="w-5 h-5 text-primary" />
          </button>
          <MobileNav
            pathname={pathname}
            isAuthenticated={isAuthenticated}
            onSearchOpen={() => setIsSearchOpen(true)}
            canSubmitArticle={journalData?.submission_access === ArticleAccess.OPEN}
            navLinks={navLinks}
          />
        </div>
      </div>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}

function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const children = item.children ?? [];
  const isActive = isChildActive(children, pathname);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={cn(
          'relative flex items-center gap-1 px-3 xl:px-4 py-3 font-ibm-sans text-sm xl:text-[16px] leading-5.5 tracking-normal transition-colors',
          isActive
            ? 'font-semibold text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800'
            : 'font-normal text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
        )}
      >
        {item.label}
        <ChevronDown
          size={16}
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
        {isActive && (
          <span className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />
        )}
      </Link>

      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div className="min-w-56 border border-zinc-200 bg-white p-1.5 shadow-xl animate-in fade-in slide-in-from-top-2 dark:border-zinc-700 dark:bg-zinc-800">
            {children.map((child) => {
              const childActive = pathname.startsWith(child.href);
              return (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    'block px-3 py-2.5 font-ibm-sans text-base transition-colors',
                    childActive
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                  )}
                >
                  {child.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNav({
  pathname,
  isAuthenticated,
  onSearchOpen,
  canSubmitArticle,
  navLinks,
}: {
  pathname: string,
  isAuthenticated: boolean,
  onSearchOpen: () => void,
  canSubmitArticle: boolean,
  navLinks: NavItem[],
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useTranslation();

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
                  {isAuthenticated && <NotificationDropdown />}
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onSearchOpen();
                    }}
                    className="p-2 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all active:scale-90"
                    aria-label={t('common.search')}
                  >
                    <Search size={20} className="text-primary" />
                  </button>
                </div>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {navLinks.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.href} className="space-y-1">
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          'flex items-center px-4 py-3 rounded-lg transition-colors',
                          isChildActive(item.children, pathname)
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        )}
                      >
                        {item.label}
                      </Link>
                      <div className="space-y-1">
                        {item.children.map((child) => {
                          const childActive = pathname.startsWith(child.href);
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setIsOpen(false)}
                              className={cn(
                                'flex items-center pl-8 pr-4 py-2.5 rounded-lg text-sm transition-colors',
                                childActive
                                  ? 'bg-primary/10 text-primary font-medium'
                                  : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
                const { href, label } = item;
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

            {canSubmitArticle && (
              <div className="p-4 border-t dark:border-zinc-800" onClick={() => setIsOpen(false)}>
                <SubmitArticleButton />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
