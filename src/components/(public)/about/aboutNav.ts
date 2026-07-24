export type AboutNavItem = { href: string; label: string };

// "Jurnal haqida" bo'limining bir manba menusi — header dropdown va sidebar ham shundan foydalanadi.
export const getAboutNavItems = (t: (key: string) => string): AboutNavItem[] => [
  { href: "/about", label: t("header.nav.aboutJournal") },
  { href: "/editorial-board", label: t("header.nav.editorialBoard") },
  { href: "/author-guidelines", label: t("header.nav.authorGuide") },
  { href: "/ethics-policy", label: t("header.nav.ethicsPolicy") },
];
