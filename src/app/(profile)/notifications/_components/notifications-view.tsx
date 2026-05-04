"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Modal } from "antd";
import { NotificationHeader } from "./notification-header";
import { NotificationItem } from "./notification-item";
import { EmptyNotifications } from "./empty-notifications";
import { NotificationDetailContent } from "./notification-detail-content";
import { Pagination } from "@/components/shared";
import PageLoading from "@/components/shared/PageLoading";
import { useNotificationListQuery } from "@/lib/api/hooks";
import { useTranslation } from "@/contexts/TranslationContext";
import { mapApiNotificationToUi } from "@/lib/notification/mapApiNotification";
import type { NotificationApiItem } from "@/types/notification-api";
import type { Notification } from "@/types/notification-ui";

const DEFAULT_PAGE_SIZE = 10;

export function NotificationsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale, t } = useTranslation();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [detailId, setDetailId] = useState<number | null>(null);

  const { data, isPending, isError, refetch, isFetching } = useNotificationListQuery({
    page,
    page_size: pageSize,
  });

  const notifications = useMemo(() => {
    const items = data?.items ?? [];
    return items.map((item: NotificationApiItem) => mapApiNotificationToUi(item, locale));
  }, [data?.items, locale]);

  const total = data?.total ?? 0;

  useEffect(() => {
    const raw = searchParams.get("id");
    if (raw) {
      const n = Number.parseInt(raw, 10);
      if (!Number.isNaN(n) && n > 0) {
        setDetailId(n);
        return;
      }
    }
    setDetailId(null);
  }, [searchParams]);

  const handlePaginationChange = (p: number, ps: number) => {
    if (ps !== pageSize) {
      setPageSize(ps);
      setPage(1);
    } else {
      setPage(p);
    }
    setDetailId((current) => {
      if (current === null) return current;
      router.replace("/notifications", { scroll: false });
      return null;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDetail = (id: number) => {
    setDetailId(id);
    router.replace(`/notifications?id=${id}`, { scroll: false });
  };

  const closeDetail = () => {
    setDetailId(null);
    router.replace("/notifications", { scroll: false });
  };

  const showEmpty = !isPending && total === 0 && !isError;
  const showList = !isPending && notifications.length > 0;

  return (
    <div className="animate-in fade-in space-y-6 py-4 duration-500 md:space-y-8 md:py-8">
      <NotificationHeader />

      {isPending && !data && <PageLoading />}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50/80 px-4 py-8 text-center dark:border-red-900/50 dark:bg-red-950/30">
          <p className="text-sm text-red-700 dark:text-red-300">
            {t("notifications.errorLoading")}
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="text-primary mt-3 text-sm font-medium underline"
          >
            {t("notifications.retry")}
          </button>
        </div>
      )}

      {!isPending && !isError && (
        <div className="relative min-h-[200px]">
          {isFetching && !isPending && (
            <div className="absolute top-0 right-0 z-10 flex items-center gap-2 rounded-lg bg-white/90 px-2 py-1 text-[11px] text-zinc-500 shadow-sm dark:bg-zinc-900/90 dark:text-zinc-400">
              <span className="border-primary h-3 w-3 animate-spin rounded-full border-2 border-t-transparent" />
              {t("notifications.updating")}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 md:gap-4">
            {showList &&
              notifications.map((notification: Notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onOpenDetail={openDetail}
                />
              ))}

            {showEmpty && <EmptyNotifications />}
          </div>

          {total > 0 && (
            <div className="mt-8 flex justify-center border-t border-zinc-100 pt-6 dark:border-zinc-800">
              <Pagination
                current={page}
                total={total}
                pageSize={pageSize}
                onChange={handlePaginationChange}
                showSizeChanger
              />
            </div>
          )}
        </div>
      )}

      <Modal
        title={
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {t("notifications.detailTitle")}
          </span>
        }
        open={detailId !== null}
        onCancel={closeDetail}
        footer={null}
        width={800}
        centered
        destroyOnHidden
        mask={{ closable: true }}
        aria-labelledby="notification-detail-title"
        classNames={{
          body: "!pt-2 max-h-[min(70vh,560px)] overflow-y-auto",
          header: "!pb-2",
        }}
      >
        {detailId !== null && (
          <NotificationDetailContent key={detailId} notificationId={detailId} />
        )}
      </Modal>
    </div>
  );
}
