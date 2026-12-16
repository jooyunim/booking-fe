import Link from 'next/link';
import { Icon } from '@/components/icon';

const MENU_ITEMS = [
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

export function StudioProfileMenu() {
  return (
    <details className="group relative shrink-0">
      <summary
        aria-label="프로필 메뉴"
        className="flex cursor-pointer list-none items-center overflow-hidden marker:content-none md:gap-2 md:rounded-[20px] md:py-1 md:pl-1.5 md:pr-3 md:group-open:bg-role-selected [&::-webkit-details-marker]:hidden"
      >
        <span className="size-7 shrink-0 rounded-full bg-photo md:size-[34px]" aria-hidden />
        <span className="hidden text-sm font-medium leading-normal text-foreground md:inline">
          소연님
        </span>
        <span className="hidden md:inline">
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </span>
      </summary>

      <div
        className="fixed inset-x-0 bottom-0 top-14 z-40 hidden bg-foreground/35 group-open:block md:hidden"
        aria-hidden
      />

      <div
        role="menu"
        aria-label="디자이너 프로필"
        className="absolute right-0 top-[calc(100%+8px)] z-50 flex w-[250px] flex-col gap-0.5 overflow-hidden rounded-[14px] border border-border bg-surface p-2 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)] md:w-[240px]"
      >
        <div className="flex w-full items-center gap-3 overflow-hidden p-2.5">
          <span className="size-11 shrink-0 rounded-full bg-photo" aria-hidden />
          <div className="flex min-w-0 flex-col gap-0.5 overflow-hidden">
            <p className="truncate text-[15px] font-bold leading-normal text-foreground">
              김소연 디자이너
            </p>
            <p className="truncate text-xs font-normal leading-normal text-muted">
              어반헤어 스튜디오
            </p>
          </div>
        </div>

        <div className="h-px w-full bg-border" aria-hidden />

        {MENU_ITEMS.map((item) =>
          item.href.startsWith('/') ? (
            <Link
              key={item.id}
              href={item.href}
              role="menuitem"
              className="flex w-full items-center gap-3 overflow-hidden rounded-[10px] p-3 text-sm font-normal leading-normal text-foreground"
            >
              <Icon src={item.icon} width={18} height={18} />
              {item.label}
            </Link>
          ) : (
            <a
              key={item.id}
              href={item.href}
              role="menuitem"
              className="flex w-full items-center gap-3 overflow-hidden rounded-[10px] p-3 text-sm font-normal leading-normal text-foreground"
            >
              <Icon src={item.icon} width={18} height={18} />
              {item.label}
            </a>
          ),
        )}

        <div className="h-px w-full bg-border" aria-hidden />

        <button
          type="button"
          role="menuitem"
          className="flex w-full items-center gap-3 overflow-hidden rounded-[10px] p-3 text-left text-sm font-medium leading-normal text-danger"
        >
          <Icon src="/icons/logout-danger.svg" width={18} height={18} />
          로그아웃
        </button>
      </div>
    </details>
  );
}
