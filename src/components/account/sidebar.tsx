import Link from 'next/link';
import { Icon } from '@/components/icon';

export type AccountSidebarActive = 'profile' | 'reviews';

const NAV_ITEMS = [
  {
    id: 'profile',
    label: '프로필',
    href: '/account',
    icon: '/icons/user.svg',
  },
  {
    id: 'reviews',
    label: '내 리뷰',
    href: '/account/reviews',
    icon: '/icons/message.svg',
  },
  {
    id: 'reservations',
    label: '예약 내역',
    href: '/reservations',
    icon: '/icons/calendar.svg',
  },
] as const;

type AccountSidebarProps = {
  active: AccountSidebarActive;
};

export function AccountSidebar({ active }: AccountSidebarProps) {
  return (
    <nav
      aria-label="마이페이지 메뉴"
      className="hidden w-[240px] shrink-0 flex-col gap-1 overflow-hidden rounded-2xl border border-border bg-surface p-3 md:flex"
    >
      {NAV_ITEMS.map((item) => {
        const isActive = item.id === active;
        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`flex w-full items-center gap-3 overflow-hidden rounded-[10px] px-3.5 py-3 text-[15px] leading-normal ${
              isActive ? 'bg-role-selected font-bold text-foreground' : 'font-normal text-muted'
            }`}
          >
            <Icon src={item.icon} width={18} height={18} />
            {item.label}
          </Link>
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
