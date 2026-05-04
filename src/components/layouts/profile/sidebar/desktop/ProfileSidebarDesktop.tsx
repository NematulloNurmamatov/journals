"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LogoutConfirmationModal } from "@/components/shared";
import { MENU_ITEMS } from "../menu-items";
import { useTranslation } from "@/contexts/TranslationContext";

interface ProfileSidebarDesktopProps {
  onClose?: () => void;
}

export function ProfileSidebarDesktop({ onClose }: ProfileSidebarDesktopProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  return (
    <nav className="hidden space-y-0.5 border lg:block">
      {MENU_ITEMS.map(({ href, labelKey, icon: Icon }) => {
        const isActive =
          pathname === href || (href !== "/profile" && pathname?.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className={`bg-brand-foreground group flex items-center gap-3 px-4 py-5 ${
              isActive
                ? "bg-primary/5 text-primary border-primary border-l-4"
                : "hover:bg-primary/5 hover:border-primary border-l-4 border-transparent"
            } `}
          >
            <Icon
              className={`h-5 w-5 shrink-0 transition-colors ${isActive ? "text-primary" : "group-hover:text-primary text-zinc-500"}`}
            />
            <span
              className={`font-medium ${isActive ? "text-primary font-semibold" : "group-hover:text-primary"}`}
            >
              {t(labelKey)}
            </span>
          </Link>
        );
      })}

      {/* Logout Button */}
      <button
        onClick={() => setLogoutModalOpen(true)}
        className="flex w-full cursor-pointer items-center gap-3 border-l-4 border-transparent bg-red-50 px-4 py-5 text-red-600 hover:border-red-500 hover:bg-red-100"
      >
        <LogOut className="h-5 w-5 shrink-0" />
        <span className="font-medium">{t("profile.sidebar.logout")}</span>
      </button>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmationModal open={logoutModalOpen} onOpenChange={setLogoutModalOpen} />
    </nav>
  );
}
