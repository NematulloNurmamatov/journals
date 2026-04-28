import apiClient from "@/lib/api/client";
import type { NotificationRegisterRequest } from "@/types/notification-type";
import type {
  NotificationApiItem,
  NotificationListParams,
  NotificationListResult,
} from "@/types/notification-api";

const urls = {
  registerToken: "/notification/register-token",
  removeToken: (token: string) => `/notification/remove-token/${encodeURIComponent(token)}`,
  unreadCount: "/notification/unread-count",
  list: "/notification/my/list",
  detail: (id: number) => `/notification/my/detail/${id}`,
};

export const notificationService = {
  registerToken: async (body: NotificationRegisterRequest): Promise<void> => {
    await apiClient.post(urls.registerToken, body);
  },

  deleteToken: async (token: string): Promise<void> => {
    await apiClient.delete(urls.removeToken(token));
  },

  getUnreadCount: async (): Promise<{ data?: { count?: number } }> => {
    const { data } = await apiClient.get<{ data?: { count?: number } }>(urls.unreadCount);
    return data;
  },

  getList: async (params: NotificationListParams): Promise<NotificationListResult> => {
    const response = await apiClient.get<Record<string, unknown>>(urls.list, { params });
    const raw = response.data;
    const inner = (typeof raw?.data === "object" && raw.data !== null ? raw.data : raw) as {
      page?: number;
      size?: number;
      total?: number;
      items?: NotificationApiItem[];
    };
    return {
      page: inner?.page ?? params.page,
      size: inner?.size ?? params.page_size,
      total: inner?.total ?? 0,
      items: Array.isArray(inner?.items) ? inner.items : [],
    };
  },

  /** Odatda backend bitta bildirishnomani o‘qilgan deb belgilaydi (e-slib bilan bir xil). */
  getDetail: async (id: number): Promise<NotificationApiItem> => {
    const response = await apiClient.get<Record<string, unknown>>(urls.detail(id));
    const raw = response.data;
    const inner = (
      typeof raw?.data === "object" && raw.data !== null ? raw.data : raw
    ) as NotificationApiItem;
    return inner;
  },
};
