import { Icon } from '@/components/icon';

export type NotificationIcon = 'calendar' | 'message' | 'star' | 'x' | 'heart' | 'info';

export type NotificationItemData = {
  id: string;
  icon: NotificationIcon;
  title: string;
  description: string;
  timeLabel: string;
  unread: boolean;
};

const ICON_SRC: Record<NotificationIcon, string> = {
  calendar: '/icons/calendar.svg',
  message: '/icons/message.svg',
  star: '/icons/notification-star.svg',
  x: '/icons/notification-x.svg',
  heart: '/icons/notification-heart.svg',
  info: '/icons/notification-info.svg',
};

type NotificationItemProps = {
  notification: NotificationItemData;
};

export function NotificationItem({ notification }: NotificationItemProps) {
  const { icon, title, description, timeLabel, unread } = notification;

  return (
    <article
      aria-label={unread ? `${title}, 안 읽음` : title}
      className={`flex w-full items-center gap-3.5 p-4 md:p-5 ${
        unread ? 'bg-surface-tint' : 'bg-surface'
      }`}
    >
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-[20px] ${
          unread ? 'bg-role-selected' : 'bg-chip'
        }`}
        aria-hidden
      >
        <Icon src={ICON_SRC[icon]} width={18} height={18} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p
          className={`text-[15px] leading-normal ${
            unread ? 'font-bold text-foreground' : 'font-normal text-muted'
          }`}
        >
          {title}
        </p>
        <p className="text-[13px] leading-normal text-muted">{description}</p>
        <p className="text-xs leading-normal text-hint">{timeLabel}</p>
      </div>

      {unread ? (
        <span className="shrink-0" aria-hidden>
          <Icon src="/icons/notification-unread.svg" width={10} height={10} />
        </span>
      ) : null}
    </article>
  );
}
