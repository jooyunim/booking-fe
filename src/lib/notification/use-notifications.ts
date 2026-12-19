'use client';

import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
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

/** 헤더 알림 점용. 목록 API의 `unreadCount`만 쓰므로 1건만 요청한다. 키가 알림 키 하위라 읽음 처리 시 함께 갱신된다. */
const useUnreadNotificationCount = (userId: string | undefined) =>
  useQuery({
    queryKey: [...notificationsQueryKey(userId ?? ''), 'unread-count'],
    queryFn: async () => (await fetchNotifications({ limit: 1 })).unreadCount,
    enabled: userId !== undefined,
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
  useUnreadNotificationCount,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
};
