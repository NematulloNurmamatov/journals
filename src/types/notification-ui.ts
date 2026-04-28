export type NotificationType = "article" | "mention" | "system";

export type NotificationStatusVariant = "pending" | "error" | "success" | "default";

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  date: string;
  statusVariant?: NotificationStatusVariant;
  applicationId?: string;
}
