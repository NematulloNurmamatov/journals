/** Backend notification list/detail (e-slib.uz / journal API). */

export interface LocalizedBlock {
  uz?: string;
  ru?: string;
  en?: string;
}

export interface NotificationApiItem {
  id: number;
  user_id?: number;
  title: LocalizedBlock;
  body: LocalizedBlock;
  topic?: string | null;
  extra_data?: Record<string, unknown> | null;
  is_email?: boolean;
  is_sms?: boolean;
  is_broadcast?: boolean;
  is_read: boolean;
  created_at: string;
}

export interface NotificationListParams {
  page: number;
  page_size: number;
  unread?: boolean;
}

export interface NotificationListResult {
  page: number;
  size: number;
  total: number;
  items: NotificationApiItem[];
}
