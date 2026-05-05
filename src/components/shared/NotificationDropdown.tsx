"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { Bell, CheckCheck, Mail, FileText, Star, ArrowRight, RefreshCw } from "lucide-react";
import { cn } from "@/utils";
import { GradientButton } from "@/components/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useNotificationListQuery, useNotificationUnreadCountQuery } from "@/lib/api/hooks";
import { useTranslation } from "@/contexts/TranslationContext";
import { mapApiNotificationToUi } from "@/lib/notification/mapApiNotification";
import type { Notification } from "@/types/notification-ui";
import type { NotificationApiItem } from "@/types/notification-api";

const PREVIEW_PAGE_SIZE = 6;

function NotificationSkeletonRow() {
  return (
    <div className="animate-pulse border-b border-zinc-100 p-4 last:border-0 dark:border-zinc-800">
      <div className="flex gap-3">
        <div className="h-10 w-10 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="h-3.5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-700" />
          <div className="h-3 w-full rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="h-3 w-1/2 rounded bg-zinc-100 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { locale, t } = useTranslation();

  const { data: unreadEnvelope } = useNotificationUnreadCountQuery();
  const listQuery = useNotificationListQuery({ page: 1, page_size: PREVIEW_PAGE_SIZE });
  const { refetch: refetchList } = listQuery;

  const serverNotifications = useMemo((): Notification[] => {
    const items = listQuery.data?.items ?? [];
    return items.map((item: NotificationApiItem) => mapApiNotificationToUi(item, locale));
  }, [listQuery.data?.items, locale]);

  const serverUnread = unreadEnvelope?.data?.count;
  const localUnread = serverNotifications.filter((n) => !n.isRead).length;
  const unreadCount = typeof serverUnread === "number" ? serverUnread : localUnread;
  const badgeLabel = unreadCount > 99 ? "99+" : unreadCount;

  useEffect(() => {
    if (isOpen) {
      void refetchList();
    }
  }, [isOpen, refetchList]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isLoading = listQuery.isPending && !listQuery.data;
  const isError = listQuery.isError;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "group relative rounded-full p-2 text-zinc-600 transition-all hover:bg-zinc-100 active:scale-95 dark:text-zinc-400 dark:hover:bg-zinc-800",
          isOpen && "bg-zinc-100 ring-2 ring-zinc-200/80 dark:bg-zinc-800 dark:ring-zinc-700",
        )}
        aria-label={t("notifications.pageTitle")}
        aria-expanded={isOpen}
      >
        <Bell
          size={20}
          className={cn(
            "text-primary transition-transform group-hover:rotate-12",
            isOpen && "rotate-0",
          )}
        />
        {unreadCount > 0 && (
          <span className="animate-in zoom-in absolute -top-0.5 -right-0.5 flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-0.5 text-[10px] font-bold text-white shadow-sm dark:border-zinc-900">
            {badgeLabel}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          className="animate-in fade-in slide-in-from-top-2 absolute right-0 z-150 mt-2 w-[min(100vw-1.5rem,22rem)] origin-top-right overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-2xl ring-1 ring-black/5 duration-200 sm:w-96 md:w-104 dark:border-zinc-700 dark:bg-zinc-900 dark:ring-white/10"
          role="dialog"
          aria-label={t("notifications.pageTitle")}
        >
          <div className="flex items-center justify-between border-b border-zinc-100 bg-linear-to-r from-zinc-50/90 to-white px-4 py-3 dark:border-zinc-800 dark:from-zinc-800/80 dark:to-zinc-900">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                {t("notifications.pageTitle")}
              </h3>
              <button
                type="button"
                onClick={() => void refetchList()}
                className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-200/80 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
                title={t("notifications.refresh")}
                aria-label={t("notifications.refreshList")}
              >
                <RefreshCw size={14} className={cn(listQuery.isFetching && "animate-spin")} />
              </button>
            </div>
            <span
              title={t("notifications.untilApi")}
              className="inline-flex cursor-not-allowed items-center gap-1 text-[11px] font-medium text-zinc-400 opacity-60"
            >
              <CheckCheck size={14} />
              {t("notifications.markAllAsRead")}
            </span>
          </div>

          <div className="max-h-[min(70vh,420px)] overflow-y-auto overscroll-contain">
            {isLoading && (
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                <NotificationSkeletonRow />
              </div>
            )}

            {!isLoading && isError && (
              <div className="px-4 py-10 text-center">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {t("notifications.loadError")}
                </p>
                <button
                  type="button"
                  onClick={() => void refetchList()}
                  className="text-primary mt-2 text-xs font-medium underline"
                >
                  {t("notifications.retry")}
                </button>
              </div>
            )}

            {!isLoading && !isError && serverNotifications.length > 0 && (
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {serverNotifications.map((n) => (
                  <Link
                    key={n.id}
                    href={`/notifications?id=${n.id}`}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "group relative block p-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                      !n.isRead && "bg-primary/4 dark:bg-primary/10",
                    )}
                  >
                    <div className="flex gap-3 pr-1">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border",
                          n.type === "article"
                            ? "border-blue-100 bg-blue-50 text-blue-500 dark:border-blue-900/40 dark:bg-blue-950/50"
                            : n.type === "mention"
                              ? "border-emerald-100 bg-emerald-50 text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/50"
                              : "border-zinc-100 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800",
                        )}
                      >
                        {n.type === "article" && <FileText size={18} />}
                        {n.type === "mention" && <Mail size={18} />}
                        {n.type === "system" && <Star size={18} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5 flex items-start justify-between gap-2">
                          <p className="line-clamp-2 pr-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            {n.title}
                          </p>
                          <span className="shrink-0 text-[10px] whitespace-nowrap text-zinc-400">
                            {n.time}
                          </span>
                        </div>
                        <p className="line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                          {n.message}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {!isLoading && !isError && serverNotifications.length === 0 && (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-800">
                  <Bell className="h-7 w-7 text-zinc-300 dark:text-zinc-600" />
                </div>
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  {t("notifications.emptyTitle")}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                  {t("notifications.emptyDescShort")}
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-zinc-100 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-800/40">
            <GradientButton
              variant="ghost"
              className="w-full justify-center gap-2 py-2.5 text-xs"
              onClick={() => {
                setIsOpen(false);
                router.push("/notifications");
              }}
            >
              {t("notifications.viewAll")}
              <ArrowRight size={14} />
            </GradientButton>
          </div>
        </div>
      )}
    </div>
  );
}
