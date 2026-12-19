import Link from 'next/link';
import { Icon } from '@/components/icon';

export type StudioSidebarActive =
  'reservations' | 'services' | 'schedule' | 'reviews' | 'stats' | 'profile';

const NAV_ITEMS = [
  {
    id: 'reservations',
    label: '예약 관리',
    href: '/studio/reservations',
    icon: '/icons/calendar.svg',
  },
  {
    id: 'services',
    label: '시술 관리',
    href: '/studio/services',
    icon: '/icons/scissors.svg',
  },

  {
    id: 'schedule',
    label: '스케줄 관리',
    href: '/studio/schedule',
    icon: '/icons/clock.svg',
  },
  {
    id: 'reviews',
    label: '리뷰 확인',
    href: '/studio/reviews',
    icon: '/icons/message.svg',
  },
  {
    id: 'stats',
    label: '통계',
    href: '/studio/stats',
    icon: '/icons/chart.svg',
  },
  {
    id: 'profile',
    label: '프로필',
    href: '/studio/profile',
    icon: '/icons/user.svg',
  },
] as const satisfies ReadonlyArray<{
  id: StudioSidebarActive;
  label: string;
  href: string;
  icon: string;
}>;

type StudioSidebarProps = {
  /** 사이드바 메뉴에 없는 화면(알림 등)은 비워 둔다. */
  active?: StudioSidebarActive;
};

export function StudioSidebar({ active }: StudioSidebarProps) {
  return (
    <nav
      aria-label="디자이너 센터 메뉴"
      className="hidden w-[240px] shrink-0 flex-col gap-1 overflow-hidden rounded-2xl border border-border bg-surface p-3 md:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === active;
        const className = `flex w-full items-center gap-3 overflow-hidden rounded-[10px] px-3.5 py-3 text-[15px] leading-normal ${
          isActive ? 'bg-role-selected font-bold text-foreground' : 'font-normal text-muted'
        }`;

        if (item.href.startsWith('/')) {
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={className}
            >
              <Icon src={item.icon} width={18} height={18} />
              {item.label}
            </Link>
          );
        }

        return (
          <a
            key={item.id}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={className}
          >
            <Icon src={item.icon} width={18} height={18} />
            {item.label}
          </a>
        );
      })}

      <button
        type="button"
        className="flex w-full items-center gap-3 overflow-hidden rounded-[10px] px-3.5 py-3 text-left text-[15px] font-normal leading-normal text-muted"
      >
        <Icon src="/icons/logout.svg" width={18} height={18} />
        로그아웃
      </button>
    </nav>
  );
}
