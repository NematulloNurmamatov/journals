"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { getAboutNavItems } from "@/components/(public)/about/aboutNav";

export type PublicNavChild = { href: string; label: string };
export type PublicNavItem = { href: string; label: string; children?: PublicNavChild[] };

/**
 * The single source of truth for the public site's main navigation.
 *
 * Every design variant renders its own navbar markup, but they all take their routes and
 * labels from here — otherwise adding a public page means remembering to add it to each
 * navbar, and one of them silently falls behind.
 */
export function usePublicNavLinks(): PublicNavItem[] {
  const { t } = useTranslation();

  return [
    { href: "/", label: t("header.nav.home") },
    {
      href: "/about",
      label: t("header.nav.aboutJournal"),
      children: getAboutNavItems(t),
    },
    { href: "/articles", label: t("header.nav.articles") },
    { href: "/editions", label: t("header.nav.editions") },
    { href: "/authors", label: t("header.nav.authors") },
    { href: "/news", label: t("header.nav.news") },
  ];
}

/** `/` only matches exactly; every other entry matches its whole subtree. */
export const isNavHrefActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

export const isNavChildActive = (children: PublicNavChild[], pathname: string) =>
  children.some((child) => pathname.startsWith(child.href));
