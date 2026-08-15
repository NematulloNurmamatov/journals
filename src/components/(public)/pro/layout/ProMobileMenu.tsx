"use client";

import React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/utils";
import { useTranslation } from "@/contexts/TranslationContext";
import {
  LanguageSwitcher,
  SubmitArticleButton,
  ThemeColorPicker,
  UserProfileDropdown,
} from "@/components/shared";
import { LoginButton } from "@/components/auth/LoginButton";
import {
  isNavChildActive,
  isNavHrefActive,
  type PublicNavItem,
} from "@/components/layouts/public/header/usePublicNavLinks";

interface ProMobileMenuProps {
  navLinks: PublicNavItem[];
  pathname: string;
  isAuthenticated: boolean;
  canSubmitArticle: boolean;
  onSearchOpen: () => void;
}

/** Drawer behind the hamburger in the pro header. Same routes as desktop, own layout. */
export function ProMobileMenu({
  navLinks,
  pathname,
  isAuthenticated,
  canSubmitArticle,
  onSearchOpen,
}: ProMobileMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useTranslation();

  const close = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={t("common.menu")}
        className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-100 active:scale-95 dark:text-zinc-400 dark:hover:bg-zinc-800"
      >
        <Menu className="h-5 w-5" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-100">
          <div
            className="animate-in fade-in absolute inset-0 bg-black/50 backdrop-blur-sm duration-200"
            onClick={close}
          />
          <div className="animate-in slide-in-from-right absolute top-0 right-0 bottom-0 flex w-[85%] max-w-85 flex-col bg-white shadow-xl duration-200 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b p-4 dark:border-zinc-800">
              {isAuthenticated ? <UserProfileDropdown /> : <LoginButton />}
              <button
                type="button"
                onClick={close}
                aria-label={t("common.close")}
                className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4">
              {navLinks.map((item) => (
                <div key={item.href} className="space-y-1">
                  <Link
                    href={item.href}
                    onClick={close}
                    className={cn(
                      "font-ibm-sans flex items-center rounded-xl px-4 py-3 text-sm transition-colors",
                      (
                        item.children
                          ? isNavChildActive(item.children, pathname)
                          : isNavHrefActive(item.href, pathname)
                      )
                        ? "bg-pro-action/10 text-pro-action font-semibold"
                        : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800",
                    )}
                  >
                    {item.label}
                  </Link>

                  {item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={close}
                      className={cn(
                        "font-ibm-sans flex items-center rounded-xl py-2.5 pr-4 pl-8 text-sm transition-colors",
                        pathname.startsWith(child.href)
                          ? "bg-pro-action/10 text-pro-action font-medium"
                          : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800",
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>

            <div className="space-y-3 border-t p-4 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <LanguageSwitcher
                  iconClassName="text-pro-action"
                  className="font-ibm-sans text-sm"
                  popupAlign="left"
                />
                <div className="flex items-center gap-1">
                  <ThemeColorPicker />
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      onSearchOpen();
                    }}
                    aria-label={t("common.search")}
                    className="rounded-full px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  >
                    {t("common.search")}
                  </button>
                </div>
              </div>

              {canSubmitArticle && (
                <div onClick={close}>
                  <SubmitArticleButton />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
