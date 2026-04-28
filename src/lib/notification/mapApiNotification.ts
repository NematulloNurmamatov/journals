import type { Locale } from "@/lib/locale-config";
import type { NotificationApiItem } from "@/types/notification-api";
import type {
  Notification,
  NotificationStatusVariant,
  NotificationType,
} from "@/types/notification-ui";
import { shortDateFormat, timeAgoFull } from "@/utils/dateFormats";

function inferType(item: NotificationApiItem): NotificationType {
  const topic = String(item.topic ?? "").toLowerCase();
  const stage = String(
    (item.extra_data as { stage?: string } | undefined)?.stage ?? "",
  ).toLowerCase();

  if (
    topic.includes("application") ||
    topic.includes("article") ||
    topic.includes("maqola") ||
    stage.includes("review") ||
    stage.includes("payment")
  ) {
    return "article";
  }
  if (
    topic.includes("comment") ||
    topic.includes("mention") ||
    topic.includes("sharh") ||
    topic.includes("peer")
  ) {
    return "mention";
  }
  return "system";
}

function pickLocalized(
  block: { uz?: string; ru?: string; en?: string } | undefined,
  locale: Locale,
) {
  if (!block) return "";
  return (block[locale] || block.uz || block.en || block.ru || "").trim();
}

function inferStatusVariant(item: NotificationApiItem): NotificationStatusVariant {
  const raw = item.extra_data?.status;
  const s = raw !== undefined && raw !== null ? String(raw) : "";
  if (s === "-1") return "error";
  if (s === "1") return "success";
  if (s === "0") return "pending";
  return "default";
}

export function mapApiNotificationToUi(item: NotificationApiItem, locale: Locale): Notification {
  const extra = item.extra_data as { application_id?: string; stage?: string } | undefined;
  return {
    id: item.id,
    type: inferType(item),
    title: pickLocalized(item.title, locale) || "—",
    message: pickLocalized(item.body, locale) || "",
    time: timeAgoFull(item.created_at),
    date: shortDateFormat(item.created_at),
    isRead: item.is_read,
    statusVariant: inferStatusVariant(item),
    applicationId: extra?.application_id ? String(extra.application_id) : undefined,
  };
}
