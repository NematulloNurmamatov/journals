"use client";

import { Bell } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";

export function EmptyNotifications() {
  const { t } = useTranslation();
  return (
    <div className="rounded-2xl border border-dashed border-zinc-200 bg-white py-20 text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-zinc-50">
        <Bell size={40} className="text-zinc-200" />
      </div>
      <h3 className="mx-auto max-w-sm text-lg font-semibold text-zinc-900">
        {t("notifications.emptyTitle")}
      </h3>
      <p className="mx-auto mt-2 max-w-sm px-4 text-sm text-zinc-500">
        {t("notifications.emptyDesc")}
      </p>
    </div>
  );
}
