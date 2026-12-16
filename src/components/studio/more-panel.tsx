import Link from 'next/link';
import { Icon } from '@/components/icon';

const MENU_ROWS = [
  {
    id: 'profile',
    label: '프로필',
    href: '/studio/profile',
    icon: '/icons/user.svg',
  },
  {
    id: 'stats',
    label: '통계',
    href: '/studio/stats',
    icon: '/icons/chart.svg',
  },
] as const;

export function MorePanel() {
  return (
    <div
      aria-labelledby="studio-more-heading-mobile"
      className="flex w-full min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:hidden"
    >
      <Link
        href="/studio/profile"
        className="flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border border-border bg-surface p-[18px]"
      >
        <span className="size-14 shrink-0 rounded-full bg-photo" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-[3px] overflow-hidden">
          <p className="truncate text-[17px] font-bold leading-normal text-foreground">
            김소연 디자이너
          </p>
          <p className="truncate text-[13px] font-normal leading-normal text-muted">
            어반헤어 스튜디오 · 역삼동
          </p>
        </div>
        <Icon src="/icons/chevron-right.svg" width={20} height={20} className="shrink-0" />
      </Link>

      <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
        {MENU_ROWS.map((row, index) => (
          <div key={row.id} className="contents">
            {index > 0 ? <div aria-hidden className="h-px w-full bg-border" /> : null}
            <Link
              href={row.href}
              className="flex w-full items-center gap-3 overflow-hidden px-[18px] py-4"
            >
              <Icon src={row.icon} width={20} height={20} className="shrink-0" />
              <span className="min-w-0 flex-1 text-[15px] font-medium leading-normal text-foreground">
                {row.label}
              </span>
              <Icon src="/icons/chevron-right.svg" width={18} height={18} className="shrink-0" />
            </Link>
          </div>
        ))}
      </div>

      <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface">
        <button
          type="button"
          className="flex w-full items-center gap-3 overflow-hidden px-[18px] py-4 text-left"
        >
          <Icon src="/icons/logout.svg" width={20} height={20} className="shrink-0" />
          <span className="text-[15px] font-medium leading-normal text-muted">로그아웃</span>
        </button>
      </div>
    </div>
  );
}
