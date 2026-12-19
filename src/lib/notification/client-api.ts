import { apiRequest, apiRequestEnvelope } from '@/lib/api/client';
import {
  notificationListResponseSchema,
  notificationReadAllSchema,
  notificationSchema,
  type Notification,
  type NotificationListResponse,
  type NotificationReadAll,
  type NotificationStatus,
} from '@/lib/notification/schema';

// 브라우저에서 쿠키를 실어 BE `/notifications/*`를 호출한다 (`next.config.ts`의 `/api/notifications` rewrite).

type FetchNotificationsParams = {
  limit: number;
  cursor?: string;
  status?: NotificationStatus;
};

const fetchNotifications = (
  params: FetchNotificationsParams,
): Promise<NotificationListResponse> => {
  const search = new URLSearchParams({ limit: String(params.limit) });
  if (params.cursor) {
    search.set('cursor', params.cursor);
  }
  if (params.status) {
    search.set('status', params.status);
  }
  return apiRequestEnvelope(
    `/api/notifications?${search.toString()}`,
    notificationListResponseSchema,
  );
};

/** `notificationId`는 recipientId가 아니라 notification id다 (API_SPEC §5). */
const markNotificationRead = (notificationId: string): Promise<Notification> =>
  apiRequest(`/api/notifications/${encodeURIComponent(notificationId)}/read`, notificationSchema, {
    method: 'PATCH',
  });

const markAllNotificationsRead = (): Promise<NotificationReadAll> =>
  apiRequest('/api/notifications/read-all', notificationReadAllSchema, { method: 'POST' });

export { fetchNotifications, markNotificationRead, markAllNotificationsRead };
export type { FetchNotificationsParams };
