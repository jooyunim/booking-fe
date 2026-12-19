import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { parseNotificationFilter } from '@/components/notifications/filter-tabs';
import { NotificationList } from '@/components/notifications/notification-list';
import { StudioShell } from '@/components/studio/shell';
import { readSession } from '@/lib/auth/session';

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
  // 레이아웃과 같은 기준으로 나눈다. BE 장애(`unavailable`)를 continue로 보내면 continue가 다시
  // 이 페이지로 돌려보내 리다이렉트가 반복된다 (레이아웃과 페이지는 병렬로 렌더링된다).
  const session = await readSession();
  if (session.status === 'unauthenticated') {
    redirect('/auth/continue?next=%2Fstudio%2Fnotifications');
  }
  if (session.status === 'unavailable') {
    throw new Error('세션을 확인할 수 없습니다.');
  }
  const { user } = session;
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
