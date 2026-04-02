import { notification } from "antd";

export interface InAppNotificationOptions {
  title: string;
  message: string;
  type?: "success" | "info" | "warning" | "error";
  duration?: number;
  onClick?: () => void;
}

export const notificationManager = {
  isSupported(): boolean {
    return (
      typeof window !== "undefined" &&
      typeof Notification !== "undefined" &&
      "Notification" in window
    );
  },

  show({ title, message, type = "info", duration = 4.5, onClick }: InAppNotificationOptions) {
    notification[type]({
      message: title,
      description: message,
      duration,
      placement: "topRight",
      onClick,
      style: { cursor: onClick ? "pointer" : "default" },
    });
  },

  showBrowser(
    title: string,
    body: string,
    options?: {
      icon?: string;
      badge?: string;
      tag?: string;
      data?: Record<string, unknown>;
      onClick?: () => void;
    },
  ): Notification | null {
    if (!this.isSupported() || Notification.permission !== "granted") {
      return null;
    }
    const n = new Notification(title, {
      body,
      icon: options?.icon,
      badge: options?.badge,
      tag: options?.tag ?? "journal-slib-notification",
      data: options?.data,
    });
    if (options?.onClick) {
      n.onclick = options.onClick;
    }
    return n;
  },

  async requestPermission(): Promise<NotificationPermission> {
    if (!this.isSupported()) {
      return "denied";
    }
    if (Notification.permission !== "denied") {
      return Notification.requestPermission();
    }
    return Notification.permission;
  },

  isPermitted(): boolean {
    return this.isSupported() && Notification.permission === "granted";
  },
};
