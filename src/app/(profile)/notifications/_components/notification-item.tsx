"use client";

import { FileText, Mail, Star, Clock } from "lucide-react";
import { cn } from "@/utils";
import type { Notification } from "@/types/notification-ui";
import { useTranslation } from "@/contexts/TranslationContext";

interface NotificationItemProps {
  notification: Notification;
  onOpenDetail?: (id: number) => void;
}

function statusDotClass(variant: Notification["statusVariant"]): string {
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

export function NotificationItem({ notification: n, onOpenDetail }: NotificationItemProps) {
  const { t } = useTranslation();
  const openDetail = () => {
    onOpenDetail?.(n.id);
  };

  return (
    <article
      onClick={openDetail}
      aria-label={`${t("notifications.detailTitle")}: ${n.title}${n.isRead ? "" : `. ${t("notifications.unread")}`}`}
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-xl border bg-white transition-all hover:shadow-md dark:bg-zinc-900",
        !n.isRead
          ? "border-primary/35 ring-primary/15 dark:ring-primary/25 shadow-md ring-1"
          : "border-zinc-200 dark:border-zinc-800",
      )}
    >
      {!n.isRead && <div className="bg-primary absolute top-0 bottom-0 left-0 w-1" />}

      <div className="flex flex-col gap-4 p-4 md:flex-row md:gap-5 md:p-5">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 md:h-14 md:w-14 md:rounded-2xl",
            n.type === "article"
              ? "border-blue-100 bg-blue-50 text-blue-500"
              : n.type === "mention"
                ? "border-emerald-100 bg-emerald-50 text-emerald-500"
                : "border-zinc-100 bg-zinc-50 text-zinc-500",
          )}
        >
          {n.type === "article" && <FileText size={20} className="md:size-6" />}
          {n.type === "mention" && <Mail size={20} className="md:size-6" />}
          {n.type === "system" && <Star size={20} className="md:size-6" />}
        </div>

        <div className="min-w-0 flex-1 space-y-2 md:space-y-1">
          <div className="flex flex-col justify-between gap-1 md:flex-row md:items-start md:gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-2">
              <div
                className={cn(
                  "mt-1.5 h-3 w-3 shrink-0 rounded-full md:mt-2 md:h-3.5 md:w-3.5",
                  statusDotClass(n.statusVariant ?? "default"),
                )}
                aria-hidden
              />
              <h3 className="text-sm font-bold tracking-tight text-zinc-900 uppercase md:text-base dark:text-zinc-100">
                {n.title}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-3 text-zinc-400 md:gap-4">
              <div className="flex items-center gap-1 text-[10px] md:text-[11px]">
                <Clock size={12} className="md:size-[14px]" />
                {n.time}
              </div>
              <span className="text-[10px] font-medium tracking-wider uppercase underline md:text-[11px]">
                {n.date}
              </span>
            </div>
          </div>

          <p className="max-w-4xl text-xs leading-relaxed text-zinc-600 md:text-sm dark:text-zinc-400">
            {n.message}
          </p>

          <div className="flex items-center pt-3 md:pt-4">
            <div className="flex flex-wrap items-center gap-3 md:gap-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openDetail();
                }}
                className="text-primary cursor-pointer text-[10px] font-extrabold tracking-tighter uppercase underline-offset-2 hover:underline md:text-[11px]"
              >
                {t("notifications.details")}
              </button>
              {!n.isRead && (
                <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase">
                  {t("notifications.new")}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
