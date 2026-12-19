'use client';

import {
  FILTER_STATUS,
  FilterTabs,
  type NotificationFilter,
} from '@/components/notifications/filter-tabs';
import { NotificationItem } from '@/components/notifications/notification-item';
import { formatNotificationTime, getNotificationCopy } from '@/lib/notification/format';
import type { Notification } from '@/lib/notification/schema';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from '@/lib/notification/use-notifications';

const EMPTY_MESSAGE: Record<NotificationFilter, string> = {
  all: '받은 알림이 없어요.',
  unread: '안 읽은 알림이 없어요.',
  read: '읽은 알림이 없어요.',
};

const toItemData = (notification: Notification, now: Date) => {
  const copy = getNotificationCopy(notification.notificationType);
  return {
    id: notification.id,
    icon: copy.icon,
    title: copy.title,
    description: notification.content,
    timeLabel: formatNotificationTime(notification.createdAt, now),
    unread: notification.status === 'UNREAD',
  };
};

type NotificationListProps = {
  /** 필터 탭 링크 기준 경로 */
  basePath: string;
  userId: string;
  filter: NotificationFilter;
};

export function NotificationList({ basePath, userId, filter }: NotificationListProps) {
  const {
    data,
    isPending,
    isFetching,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useNotifications(userId, FILTER_STATUS[filter]);
  const markRead = useMarkNotificationRead(userId);
  const markAllRead = useMarkAllNotificationsRead(userId);

  const notifications = data?.pages.flatMap((page) => page.data) ?? [];
  // unreadCount는 필터와 무관한 전체 기준이므로 가장 최근에 받은 페이지 값을 쓴다.
  const unreadCount = data?.pages.at(-1)?.unreadCount ?? null;
  const now = new Date();

  const mutationError = markRead.isError
    ? '알림을 읽음 처리하지 못했어요. 다시 시도해 주세요.'
    : markAllRead.isError
      ? '모든 알림을 읽음 처리하지 못했어요. 다시 시도해 주세요.'
      : null;

  // 목록 끝 표시가 화면에 보이면 다음 페이지를 불러온다. React 19 ref cleanup으로 observer를 정리한다.
  // 읽음 처리 후 전체 재조회 중에는 건너뛴다. 재조회를 취소하면 읽은 알림이 안 읽음으로 남는다.
  const sentinelRef = (node: HTMLDivElement | null) => {
    if (!node || !hasNextPage || isFetchNextPageError || isFetching) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void fetchNextPage({ cancelRefetch: false });
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  };

  return (
    <>
      <div className="flex w-full items-center justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-2xl font-bold leading-normal text-foreground md:text-[28px]">알림</h1>
          {unreadCount !== null ? (
            <p className="text-sm font-medium leading-normal text-muted md:hidden">
              안 읽은 알림 {unreadCount}개
            </p>
          ) : null}
        </div>
        <button
          type="button"
          disabled={markAllRead.isPending || unreadCount === null || unreadCount === 0}
          onClick={() => {
            markRead.reset();
            markAllRead.mutate();
          }}
          className="shrink-0 text-sm font-medium leading-normal text-brand underline disabled:text-hint disabled:no-underline"
        >
          모두 읽음 처리
        </button>
      </div>

      <FilterTabs basePath={basePath} value={filter} unreadCount={unreadCount} />

      {mutationError ? (
        <p role="alert" className="text-sm text-danger">
          {mutationError}
        </p>
      ) : null}

      {isPending ? (
        <p role="status" className="py-10 text-center text-sm text-muted">
          알림을 불러오는 중…
        </p>
      ) : data === undefined ? (
        // 첫 페이지부터 실패한 경우만 전체 에러로 본다. 다음 페이지·재조회 실패는 기존 목록을 유지한다.
        <div role="alert" className="flex flex-col items-center gap-2 py-10">
          <p className="text-sm text-muted">알림을 불러오지 못했어요.</p>
          <button
            type="button"
            className="h-9 rounded-[20px] border border-border-soft bg-surface px-4 text-sm text-foreground"
            onClick={() => void refetch()}
          >
            다시 시도
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">{EMPTY_MESSAGE[filter]}</p>
      ) : (
        <>
          <ul className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
            {notifications.map((notification) => (
              <li key={notification.recipientId} className="w-full">
                <NotificationItem
                  notification={toItemData(notification, now)}
                  pending={markRead.isPending && markRead.variables === notification.id}
                  onRead={() => {
                    markAllRead.reset();
                    markRead.mutate(notification.id);
                  }}
                />
              </li>
            ))}
          </ul>

          {isFetchNextPageError ? (
            <div className="flex flex-col items-center gap-2 py-6">
              <p className="text-sm text-muted">알림을 더 불러오지 못했어요.</p>
              <button
                type="button"
                className="h-9 rounded-[20px] border border-border-soft bg-surface px-4 text-sm text-foreground"
                onClick={() => void fetchNextPage()}
              >
                다시 시도
              </button>
            </div>
          ) : hasNextPage ? (
            <div
              ref={sentinelRef}
              role="status"
              aria-live="polite"
              className="py-6 text-center text-sm text-muted"
            >
              {isFetchingNextPage ? '불러오는 중…' : null}
            </div>
          ) : null}
        </>
      )}
    </>
  );
}
