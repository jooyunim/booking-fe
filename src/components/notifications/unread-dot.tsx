'use client';

import { useMe } from '@/lib/auth/use-me';
import { useUnreadNotificationCount } from '@/lib/notification/use-notifications';

type UnreadDotProps = {
  className: string;
};

/** 알림 아이콘 위 빨간 점. 안 읽은 알림이 있을 때만 보인다 (부모는 `relative`여야 한다). */
export function UnreadDot({ className }: UnreadDotProps) {
  const { data: me } = useMe();
  const { data: unreadCount } = useUnreadNotificationCount(me?.id);

  if (!unreadCount) {
    return null;
  }

  return <span className={`absolute rounded-full bg-danger ${className}`} aria-hidden />;
}
