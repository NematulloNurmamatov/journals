export type NotificationType = "article" | "mention" | "system";

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  date: string;
}
