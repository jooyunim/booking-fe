import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { parseNotificationFilter } from '@/components/notifications/filter-tabs';
import { NotificationList } from '@/components/notifications/notification-list';
import { StudioShell } from '@/components/studio/shell';
import { getSession } from '@/lib/auth/session';

type StudioNotificationsPageProps = {
  searchParams: Promise<{ filter?: string | string[] }>;
};

export const metadata: Metadata = {
  title: '알림',
  description: '예약과 서비스 관련 알림을 확인하세요.',
};

export default async function StudioNotificationsPage({
  searchParams,
}: StudioNotificationsPageProps) {
  // `(private)/layout`과 같은 요청 단위 캐시를 쓰므로 BE를 다시 호출하지 않는다.
  const user = await getSession();
  if (!user) {
    redirect('/auth/continue?next=%2Fstudio%2Fnotifications');
  }
  const filter = parseNotificationFilter((await searchParams).filter);

  return (
    <StudioShell mobileTab={null}>
      <section
        aria-label="알림 목록"
        className="flex w-full min-w-0 flex-1 flex-col gap-3.5 md:gap-5"
      >
        {/* 필터가 바뀌면 다시 마운트해 읽음 처리 에러 등 이전 필터의 상태를 비운다. */}
        <NotificationList
          key={filter}
          basePath="/studio/notifications"
          userId={user.id}
          filter={filter}
        />
      </section>
    </StudioShell>
  );
}
