"use client";

import { CheckCheck, Trash2 } from "lucide-react";
import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { GradientButton } from "@/components/ui";

export function NotificationHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <ProfilePageTitle title="Bildirishnomalar" />
      <div className="flex flex-wrap gap-2 md:gap-3">
        <GradientButton
          variant="ghost"
          className="flex-1 px-3 py-2 text-[10px] sm:flex-none md:text-xs"
        >
          <CheckCheck size={14} className="mr-1.5 md:mr-2" />
          Hammasini o'qilgan
        </GradientButton>
        <GradientButton
          variant="error-outline"
          className="flex-1 px-3 py-2 text-[10px] sm:flex-none md:text-xs"
        >
          <Trash2 size={14} className="mr-1.5 md:mr-2" />
          Tozalash
        </GradientButton>
      </div>
    </div>
  );
}
