import type { NotificationIcon } from '@/components/notifications/notification-item';
import type { NotificationType } from '@/lib/notification/schema';

type NotificationCopy = {
  icon: NotificationIcon;
  title: string;
};

const NOTIFICATION_COPY: Record<NotificationType, NotificationCopy> = {
  GENERAL: { icon: 'info', title: '공지사항' },
  RESERVATION_REQUESTED: { icon: 'message', title: '예약 요청이 접수됐어요' },
  RESERVED: { icon: 'calendar', title: '예약이 확정됐어요' },
  REJECTED: { icon: 'x', title: '예약이 거절됐어요' },
  UPDATED: { icon: 'calendar', title: '예약이 변경됐어요' },
  CANCELED: { icon: 'x', title: '예약이 취소됐어요' },
  REMINDER: { icon: 'calendar', title: '곧 예약 시간이에요' },
  REVIEW_REQUEST: { icon: 'star', title: '리뷰를 남겨 주세요' },
  REVIEW_CREATED: { icon: 'star', title: '새 리뷰가 등록됐어요' },
};

const getNotificationCopy = (type: NotificationType): NotificationCopy => NOTIFICATION_COPY[type];

const KST_DATE = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

const toKstDateParts = (date: Date): { year: number; month: number; day: number } => {
  const parts = KST_DATE.formatToParts(date);
  const pick = (type: 'year' | 'month' | 'day'): number =>
    Number(parts.find((part) => part.type === type)?.value);
  return { year: pick('year'), month: pick('month'), day: pick('day') };
};

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** 알림 시각 라벨: 방금 전 / N분 전 / N시간 전 / 어제 / M월 D일 (KST 기준, 다른 해는 연도 포함). */
const formatNotificationTime = (createdAt: string, now: Date = new Date()): string => {
  const created = new Date(createdAt);
  if (Number.isNaN(created.getTime())) {
    return '';
  }

  const diff = now.getTime() - created.getTime();
  if (diff < MINUTE) {
    return '방금 전';
  }
  if (diff < HOUR) {
    return `${Math.floor(diff / MINUTE)}분 전`;
  }

  const createdDay = toKstDateParts(created);
  const today = toKstDateParts(now);
  const yesterday = toKstDateParts(new Date(now.getTime() - DAY));
  const isSameDay = (a: typeof today, b: typeof today) =>
    a.year === b.year && a.month === b.month && a.day === b.day;

  if (isSameDay(createdDay, today)) {
    return `${Math.floor(diff / HOUR)}시간 전`;
  }
  if (isSameDay(createdDay, yesterday)) {
    return '어제';
  }
  if (createdDay.year === today.year) {
    return `${createdDay.month}월 ${createdDay.day}일`;
  }
  return `${createdDay.year}년 ${createdDay.month}월 ${createdDay.day}일`;
};

export { getNotificationCopy, formatNotificationTime };
export type { NotificationCopy };
