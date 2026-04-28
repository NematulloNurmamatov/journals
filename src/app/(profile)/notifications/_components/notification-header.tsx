"use client";

import { CheckCheck, Trash2 } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";

export function NotificationHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <ProfilePageTitle title="Bildirishnomalar" />
      <div className="flex flex-wrap gap-2 md:gap-3">
        <span title="Tez orada" className="inline-flex flex-1 sm:flex-none">
          <GradientButton
            type="button"
            variant="ghost"
            disabled
            className="w-full px-3 py-2 text-[10px] sm:w-auto md:text-xs"
          >
            <CheckCheck size={14} className="mr-1.5 md:mr-2" />
            Hammasini o&apos;qilgan
          </GradientButton>
        </span>
        <span title="Tez orada" className="inline-flex flex-1 sm:flex-none">
          <GradientButton
            type="button"
            variant="error-outline"
            disabled
            className="w-full px-3 py-2 text-[10px] sm:w-auto md:text-xs"
          >
            <Trash2 size={14} className="mr-1.5 md:mr-2" />
            Tozalash
          </GradientButton>
        </span>
      </div>
    </div>
  );
}
