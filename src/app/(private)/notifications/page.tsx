import type { Metadata } from 'next';
import { FilterTabs } from '@/components/notifications/filter-tabs';
import {
  NotificationItem,
  type NotificationItemData,
} from '@/components/notifications/notification-item';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '알림',
  description: '예약과 서비스 관련 알림을 확인하세요.',
};

const NOTIFICATIONS: readonly NotificationItemData[] = [
  {
    id: '1',
    icon: 'calendar',
    title: '예약이 확정됐어요',
    description: '김소연 디자이너 · 12월 12일 (토) 14:00',
    timeLabel: '방금 전',
    unread: true,
  },
  {
    id: '2',
    icon: 'message',
    title: '취소 요청이 접수됐어요',
    description: '디자이너가 확인한 뒤 처리돼요.',
    timeLabel: '1시간 전',
    unread: true,
  },
  {
    id: '3',
    icon: 'star',
    title: '시술이 완료됐어요',
    description: '리뷰를 남겨 주세요.',
    timeLabel: '어제',
    unread: true,
  },
  {
    id: '4',
    icon: 'x',
    title: '예약이 취소됐어요',
    description: '이준호 디자이너 · 12월 3일 (목) 11:00',
    timeLabel: '12월 3일',
    unread: false,
  },
  {
    id: '5',
    icon: 'heart',
    title: '찜한 디자이너가 새 포트폴리오를 올렸어요',
    description: '박지은 디자이너',
    timeLabel: '12월 1일',
    unread: false,
  },
  {
    id: '6',
    icon: 'info',
    title: '[공지] 서비스 점검 안내',
    description: '12월 10일 02:00 ~ 04:00',
    timeLabel: '11월 28일',
    unread: false,
  },
];

export default function NotificationsPage() {
  return (
    <>
      <SiteHeader variant="member" activeHref="/notifications" />

      <main className="flex w-full flex-1 flex-col items-center p-4 md:px-0 md:py-10">
        <section
          aria-label="알림 목록"
          className="flex w-full max-w-[760px] flex-col gap-3.5 md:gap-5"
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="text-2xl font-bold leading-normal text-foreground md:text-[28px]">
                알림
              </h1>
              <p className="text-sm font-medium leading-normal text-muted md:hidden">
                안 읽은 알림 3개
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 text-sm font-medium leading-normal text-brand underline"
            >
              모두 읽음 처리
            </button>
          </div>

          <FilterTabs />

          <ul className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
            {NOTIFICATIONS.map((notification) => (
              <li key={notification.id} className="w-full">
                <NotificationItem notification={notification} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
