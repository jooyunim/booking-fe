import { Icon } from '@/components/icon';

export type NotificationIcon = 'calendar' | 'message' | 'star' | 'x' | 'heart' | 'info';

export type NotificationItemData = {
  id: string;
  icon: NotificationIcon;
  title: string;
  description: string | null;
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
  /** 안 읽은 알림을 누르면 호출된다. 없으면 클릭할 수 없는 행으로 렌더링한다. */
  onRead?: () => void;
  pending?: boolean;
};

export function NotificationItem({ notification, onRead, pending = false }: NotificationItemProps) {
  const { icon, title, description, timeLabel, unread } = notification;
  const label = unread ? `${title}, 안 읽음` : title;

  const body = (
    <>
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-[20px] ${
          unread ? 'bg-role-selected' : 'bg-chip'
        }`}
        aria-hidden
      >
        <Icon src={ICON_SRC[icon]} width={18} height={18} />
      </span>

      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={`block text-[15px] leading-normal ${
            unread ? 'font-bold text-foreground' : 'font-normal text-muted'
          }`}
        >
          {title}
        </span>
        {description ? (
          <span className="block whitespace-pre-line break-words text-[13px] leading-normal text-muted">
            {description}
          </span>
        ) : null}
        <span className="block text-xs leading-normal text-hint">{timeLabel}</span>
        {unread && onRead ? <span className="sr-only">안 읽음, 눌러서 읽음 처리</span> : null}
      </span>

      {unread ? (
        <span className="shrink-0" aria-hidden>
          <Icon src="/icons/notification-unread.svg" width={10} height={10} />
        </span>
      ) : null}
    </>
  );

  const className = `flex w-full items-center gap-3.5 p-4 text-left md:p-5 ${
    unread ? 'bg-surface-tint' : 'bg-surface'
  }`;

  if (unread && onRead) {
    return (
      // aria-label을 붙이면 본문·시각이 접근 가능한 이름에서 빠지므로, 내용을 그대로 이름으로 쓴다.
      <button
        type="button"
        aria-busy={pending}
        disabled={pending}
        onClick={onRead}
        className={`${className} disabled:opacity-60`}
      >
        {body}
      </button>
    );
  }

  return (
    <article aria-label={label} className={className}>
      {body}
    </article>
  );
}
