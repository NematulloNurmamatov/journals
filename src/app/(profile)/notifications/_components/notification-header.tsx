"use client";

import { CheckCheck, Trash2 } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";

import { useTranslation } from "@/contexts/TranslationContext";

export function NotificationHeader() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <ProfilePageTitle title={t("notifications.pageTitle")} />
      <div className="flex flex-wrap gap-2 md:gap-3">
        <span title={t("notifications.comingSoon")} className="inline-flex flex-1 sm:flex-none">
          <GradientButton
            type="button"
            variant="ghost"
            disabled
            className="w-full px-3 py-2 text-[10px] sm:w-auto md:text-xs"
          >
            <CheckCheck size={14} className="mr-1.5 md:mr-2" />
            {t("notifications.markAllAsRead")}
          </GradientButton>
        </span>
        <span title={t("notifications.comingSoon")} className="inline-flex flex-1 sm:flex-none">
          <GradientButton
            type="button"
            variant="error-outline"
            disabled
            className="w-full px-3 py-2 text-[10px] sm:w-auto md:text-xs"
          >
            <Trash2 size={14} className="mr-1.5 md:mr-2" />
            {t("notifications.clear")}
          </GradientButton>
        </span>
      </div>
    </div>
  );
}
