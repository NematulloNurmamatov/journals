"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/utils";
import { useAuth } from "@/contexts/AuthContext";
import { useTranslation } from "@/contexts/TranslationContext";
import { useJournalDetail } from "@/lib/api/hooks/useJournal";
import { getLocalizedContent } from "@/utils/formatters";
import { ArticleAccess } from "@/constants/enums";
import { SearchOverlay } from "@/components/layouts/public/header/SearchOverlay";
import {
  usePublicNavLinks,
  isNavChildActive,
  isNavHrefActive,
  type PublicNavItem,
} from "@/components/layouts/public/header/usePublicNavLinks";
import { ProTopBar } from "./ProTopBar";
import { ProMobileMenu } from "./ProMobileMenu";

/**
 * Pro header: a slim utility bar (ISSN, search, language, account) above a white bar that
 * carries the journal name and the main navigation. Classic instead puts contacts and
 * socials in the top bar and the account controls in the nav row.
 *
 * The routes and labels come from `usePublicNavLinks`, and the search overlay and the
 * account / language widgets are the shared ones — only the markup here is pro's own.
 */
export function ProHeader() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const { t, locale } = useTranslation();
  const { data: journalResponse, isLoading } = useJournalDetail();
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  const navLinks = usePublicNavLinks();
  const journal = journalResponse?.data?.journal;
  const journalName = journal?.name ? getLocalizedContent(journal.name, locale).toUpperCase() : "-";
  const canSubmitArticle = journal?.submission_access === ArticleAccess.OPEN;

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <ProTopBar onSearchOpen={() => setIsSearchOpen(true)} />

      <div className="border-pro-border-subtle bg-pro-layer-01 border-b">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-6 lg:h-19">
            <Link
              href="/"
              className="text-pro-action max-w-60 shrink-0 font-[Helvetica,Arial,sans-serif] text-[20px] leading-7 font-bold tracking-normal md:max-w-140"
            >
              {isLoading ? "..." : journalName}
            </Link>

            <nav className="hidden items-center gap-10 lg:flex">
              {navLinks.map((item) =>
                item.children ? (
                  <ProNavDropdown key={item.href} item={item} pathname={pathname} />
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "font-ibm-sans py-2 text-[14px] leading-4.5 tracking-[0.16px] transition-colors",
                      isNavHrefActive(item.href, pathname)
                        ? "text-pro-action font-semibold"
                        : "text-pro-text-secondary hover:text-pro-action font-normal",
                    )}
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>

            <div className="flex items-center gap-1 lg:hidden">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label={t("common.search")}
                className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 active:scale-95 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                <Search size={18} />
              </button>

              <ProMobileMenu
                navLinks={navLinks}
                pathname={pathname}
                isAuthenticated={isAuthenticated}
                canSubmitArticle={canSubmitArticle}
                onSearchOpen={() => setIsSearchOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
}

function ProNavDropdown({ item, pathname }: { item: PublicNavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const children = item.children ?? [];
  const isActive = isNavChildActive(children, pathname);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className={cn(
          "font-ibm-sans flex items-center gap-1 py-2 text-[14px] leading-4.5 tracking-[0.16px] transition-colors",
          isActive
            ? "text-pro-action font-semibold"
            : "text-pro-text-secondary hover:text-pro-action font-normal",
        )}
      >
        {item.label}
        <ChevronDown size={15} className={cn("transition-transform", open && "rotate-180")} />
      </Link>

      {open && (
        <div className="absolute top-full left-0 z-50 pt-2">
          <div className="animate-in fade-in slide-in-from-top-2 min-w-60 rounded-lg border border-zinc-200 bg-white p-1.5 shadow-xl dark:border-zinc-700 dark:bg-zinc-800">
            {children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={cn(
                  "font-ibm-sans block rounded-md px-3 py-2.5 text-[14px] leading-4.5 tracking-[0.16px] transition-colors",
                  pathname.startsWith(child.href)
                    ? "bg-pro-action/10 text-pro-action font-semibold"
                    : "text-pro-text-secondary hover:bg-pro-bg",
                )}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
