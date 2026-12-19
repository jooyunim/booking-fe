'use client';

import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '@/lib/notification/client-api';
import type { NotificationStatus } from '@/lib/notification/schema';

const PAGE_SIZE = 20;

// 같은 탭에서 다른 계정으로 로그인해도 이전 사용자의 알림 캐시가 보이지 않도록 사용자 id로 나눈다.
const notificationsQueryKey = (userId: string) => ['notifications', userId] as const;

const notificationListQueryKey = (userId: string, status: NotificationStatus | undefined) =>
  [...notificationsQueryKey(userId), 'list', status ?? 'ALL'] as const;

const useNotifications = (userId: string, status: NotificationStatus | undefined) =>
  useInfiniteQuery({
    queryKey: notificationListQueryKey(userId, status),
    queryFn: ({ pageParam }) =>
      fetchNotifications({ limit: PAGE_SIZE, cursor: pageParam ?? undefined, status }),
    initialPageParam: null as string | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });

// 읽음 상태가 바뀌면 필터별 목록·unreadCount가 모두 달라지므로 알림 쿼리 전체를 다시 불러온다.
const useMarkNotificationRead = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationsQueryKey(userId) }),
  });
};

const useMarkAllNotificationsRead = (userId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationsQueryKey(userId) }),
  });
};

export {
  notificationsQueryKey,
  notificationListQueryKey,
  useNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
};
