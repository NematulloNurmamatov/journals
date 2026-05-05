"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MENU_ITEMS } from "../menu-items";
import { useTranslation } from "@/contexts/TranslationContext";

interface ProfileSidebarMobileProps {
  onClose?: () => void;
}

export function ProfileSidebarMobile({ onClose }: ProfileSidebarMobileProps) {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav className="pb-safe fixed right-0 bottom-0 left-0 z-50 border-t border-zinc-200 bg-white px-2 lg:hidden dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex h-16 items-center justify-around">
        {MENU_ITEMS.map(({ href, labelKey, icon: Icon }) => {
          const isActive =
            pathname === href || (href !== "/profile" && pathname?.startsWith(`${href}/`));

          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex h-full w-full flex-col items-center justify-center space-y-1 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300"
              } `}
            >
              <Icon className={`h-6 w-6 stroke-[1.5px] ${isActive ? "fill-primary/10" : ""}`} />
              <span className="max-w-[80px] truncate text-center text-[10px] leading-none font-medium">
                {t(labelKey)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
