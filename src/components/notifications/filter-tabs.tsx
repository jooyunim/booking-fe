import Link from 'next/link';
import type { NotificationStatus } from '@/lib/notification/schema';

const NOTIFICATION_FILTERS = ['all', 'unread', 'read'] as const;

type NotificationFilter = (typeof NOTIFICATION_FILTERS)[number];

const FILTER_STATUS: Record<NotificationFilter, NotificationStatus | undefined> = {
  all: undefined,
  unread: 'UNREAD',
  read: 'READ',
};

const filterHref = (basePath: string, filter: NotificationFilter): string =>
  filter === 'all' ? basePath : `${basePath}?filter=${filter}`;

const isNotificationFilter = (value: string): value is NotificationFilter =>
  (NOTIFICATION_FILTERS as readonly string[]).includes(value);

/** `?filter=` 값을 해석한다. 알 수 없는 값은 전체로 본다. */
const parseNotificationFilter = (raw: string | string[] | undefined): NotificationFilter => {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return value && isNotificationFilter(value) ? value : 'all';
};

type FilterTabsProps = {
  /** 고객 `/notifications`, 디자이너 `/studio/notifications` */
  basePath: string;
  value: NotificationFilter;
  unreadCount: number | null;
};

export function FilterTabs({ basePath, value, unreadCount }: FilterTabsProps) {
  const tabs: readonly { id: NotificationFilter; label: string }[] = [
    { id: 'all', label: '전체' },
    { id: 'unread', label: unreadCount === null ? '안 읽음' : `안 읽음 ${unreadCount}` },
    { id: 'read', label: '읽음' },
  ];

  return (
    <nav aria-label="알림 필터">
      <ul className="flex items-start gap-2">
        {tabs.map((tab) => {
          const active = tab.id === value;
          return (
            <li key={tab.id}>
              <Link
                href={filterHref(basePath, tab.id)}
                replace
                scroll={false}
                aria-current={active ? 'page' : undefined}
                className={`inline-block rounded-[20px] px-4 py-2 text-sm leading-normal ${
                  active
                    ? 'bg-accent font-medium text-white'
                    : 'border border-border-soft bg-surface font-normal text-foreground'
                }`}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export { FILTER_STATUS, parseNotificationFilter };
export type { NotificationFilter };
