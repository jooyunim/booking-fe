import Link from 'next/link';
import { Icon } from '@/components/icon';

export type StudioTabActive = 'reservations' | 'services' | 'schedule' | 'reviews' | 'more';

const TABS = [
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
    id: 'more',
    label: '더보기',
    href: '/studio/more',
    icon: '/icons/menu-accent.svg',
    iconInactive: '/icons/menu-list.svg',
  },
] as const satisfies ReadonlyArray<{
  id: StudioTabActive;
  label: string;
  href: string;
  icon: string;
  iconInactive?: string;
}>;

type StudioBottomTabBarProps = {
  /** `null`이면 선택된 탭 없음 (알림 등 탭에 없는 화면). */
  active: StudioTabActive | null;
};

export function StudioBottomTabBar({ active }: StudioBottomTabBarProps) {
  return (
    <nav
      aria-label="디자이너 센터 하단 메뉴"
      className="fixed inset-x-0 bottom-0 z-40 flex items-start justify-between border border-border bg-surface px-3 pb-[18px] pt-2.5 md:hidden"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        const iconSrc =
          isActive || !('iconInactive' in tab && tab.iconInactive) ? tab.icon : tab.iconInactive;
        const className = `flex flex-col items-center gap-1 overflow-hidden ${
          isActive ? 'font-bold text-accent' : 'font-normal text-muted'
        }`;

        const content = (
          <>
            <Icon src={iconSrc} width={22} height={22} />
            <span className="text-[11px] leading-normal">{tab.label}</span>
          </>
        );

        if (tab.href.startsWith('/')) {
          return (
            <Link
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              className={className}
            >
              {content}
            </Link>
          );
        }

        return (
          <a
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={className}
          >
            {content}
          </a>
        );
      })}
    </nav>
  );
}
