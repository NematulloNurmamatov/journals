"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useNotificationDetailQuery } from "@/lib/api/hooks";
import { useTranslation } from "@/contexts/TranslationContext";
import { mapApiNotificationToUi } from "@/lib/notification/mapApiNotification";
import { fullDateTimeFormat } from "@/utils/dateFormats";
import { cn } from "@/utils";
import type { NotificationStatusVariant } from "@/types/notification-ui";

interface NotificationDetailContentProps {
  notificationId: number;
}

function statusDotClass(variant: NotificationStatusVariant) {
  switch (variant) {
    case "error":
      return "bg-red-500";
    case "success":
      return "bg-emerald-500";
    case "pending":
      return "bg-amber-400";
    default:
      return "bg-sky-500";
  }
}

export function NotificationDetailContent({ notificationId }: NotificationDetailContentProps) {
  const { locale, t } = useTranslation();
  const { data, isPending, isError, refetch } = useNotificationDetailQuery(notificationId);

  const ui = useMemo(() => (data ? mapApiNotificationToUi(data, locale) : null), [data, locale]);

  if (isPending) {
    return (
      <div className="px-1 py-8 text-center">
        <div className="border-primary mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-t-transparent" />
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t("notifications.loading")}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="px-1 py-8 text-center">
        <p className="text-sm text-red-600 dark:text-red-400">{t("notifications.detailError")}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="text-primary mt-2 text-sm font-medium underline"
        >
          {t("notifications.retry")}
        </button>
      </div>
    );
  }

  if (!ui || !data) {
    return (
      <div className="px-1 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {t("notifications.notFound")}
      </div>
    );
  }

  const variant = ui.statusVariant ?? "default";

  return (
    <div className="space-y-6 px-1">
      <div className="flex items-start gap-3">
        <div
          className={cn("mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full", statusDotClass(variant))}
          aria-hidden
        />
        <h2
          id="notification-detail-title"
          className="flex-1 text-base font-semibold tracking-tight text-balance text-zinc-900 dark:text-zinc-100"
        >
          {ui.title}
        </h2>
      </div>

      <p className="text-sm leading-relaxed whitespace-pre-line text-zinc-700 dark:text-zinc-300">
        {ui.message}
      </p>

      <div className="flex flex-col gap-3 border-t border-zinc-100 pt-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <time dateTime={data.created_at}>{fullDateTimeFormat(data.created_at)}</time>
        {ui.applicationId && (
          <Link
            href={`/my-applications/${ui.applicationId}`}
            className="text-primary w-fit text-sm font-medium hover:underline"
          >
            {t("notifications.goToApp")}
          </Link>
        )}
      </div>
    </div>
  );
}
