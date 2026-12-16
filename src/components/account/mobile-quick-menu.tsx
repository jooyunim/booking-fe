import Link from 'next/link';
import { Icon } from '@/components/icon';

const ITEMS = [
  {
    label: '내 리뷰',
    href: '/account/reviews',
    icon: '/icons/message.svg',
  },
  {
    label: '예약 내역',
    href: '/reservations',
    icon: '/icons/calendar.svg',
  },
] as const;

export function MobileQuickMenu() {
  return (
    <nav
      aria-label="마이페이지 바로가기"
      className="flex w-full flex-col overflow-hidden rounded-[14px] border border-border bg-surface md:hidden"
    >
      <ul className="flex w-full flex-col divide-y divide-border">
        {ITEMS.map((item) => (
          <li key={item.href} className="w-full">
            <Link
              href={item.href}
              className="flex w-full items-center gap-3 p-4 text-[15px] font-medium leading-normal text-foreground"
            >
              <Icon src={item.icon} width={20} height={20} />
              <span className="min-w-0 flex-1">{item.label}</span>
              <Icon src="/icons/chevron-right.svg" width={18} height={18} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
