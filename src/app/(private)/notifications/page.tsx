import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { parseNotificationFilter } from '@/components/notifications/filter-tabs';
import { NotificationList } from '@/components/notifications/notification-list';
import { SiteHeader } from '@/components/site-header';
import { readSession } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: '알림',
  description: '예약과 서비스 관련 알림을 확인하세요.',
};

type NotificationsPageProps = {
  searchParams: Promise<{ filter?: string | string[] }>;
};

export default async function NotificationsPage({ searchParams }: NotificationsPageProps) {
  // `(private)/layout`과 같은 요청 단위 캐시를 쓰므로 BE를 다시 호출하지 않는다.
  // 레이아웃과 같은 기준으로 나눈다. BE 장애(`unavailable`)를 continue로 보내면 continue가 다시
  // 이 페이지로 돌려보내 리다이렉트가 반복된다 (레이아웃과 페이지는 병렬로 렌더링된다).
  const session = await readSession();
  if (session.status === 'unauthenticated') {
    redirect('/auth/continue?next=%2Fnotifications');
  }
  if (session.status === 'unavailable') {
    throw new Error('세션을 확인할 수 없습니다.');
  }
  const { user } = session;
  const filter = parseNotificationFilter((await searchParams).filter);
  // 디자이너는 디자이너 센터 헤더가 있는 알림 화면에서 본다.
  if (user.role === 'DESIGNER') {
    redirect(filter === 'all' ? '/studio/notifications' : `/studio/notifications?filter=${filter}`);
  }

  return (
    <>
      <SiteHeader variant="member" activeHref="/notifications" />

      <main className="flex w-full flex-1 flex-col items-center p-4 md:px-0 md:py-10">
        <section
          aria-label="알림 목록"
          className="flex w-full max-w-[760px] flex-col gap-3.5 md:gap-5"
        >
          {/* 필터가 바뀌면 다시 마운트해 읽음 처리 에러 등 이전 필터의 상태를 비운다. */}
          <NotificationList
            key={filter}
            basePath="/notifications"
            userId={user.id}
            filter={filter}
          />
        </section>
      </main>
    </>
  );
}
