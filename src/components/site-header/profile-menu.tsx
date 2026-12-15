'use client';

import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/icon';
import { isApiError } from '@/lib/api/client';
import { logout } from '@/lib/auth/api';
import { meQueryKey } from '@/lib/auth/use-me';

const MENU_ITEMS = [
  { label: '내 예약', icon: '/icons/calendar.svg', href: '/reservations' },
  { label: '찜한 디자이너', icon: '/icons/heart-foreground.svg', href: '#' },
  { label: '내 리뷰', icon: '/icons/message.svg', href: '/account/reviews' },
] as const;

type ProfileMenuProps = {
  trigger?: 'icon' | 'avatar';
  displayName?: string;
};

export function ProfileMenu({ trigger = 'icon', displayName }: ProfileMenuProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const nameLabel = displayName ? `${displayName}님` : '회원님';

  const summaryClassName =
    trigger === 'avatar'
      ? 'block size-8 list-none rounded-full bg-photo marker:content-none [&::-webkit-details-marker]:hidden'
      : 'flex size-8 list-none items-center justify-center rounded-2xl border border-foreground marker:content-none [&::-webkit-details-marker]:hidden';

  const onLogout = async () => {
    try {
      await logout();
    } catch (error) {
      if (!isApiError(error) || error.status !== 401) {
        return;
      }
    }
    queryClient.setQueryData(meQueryKey, null);
    queryClient.removeQueries({ queryKey: meQueryKey });
    router.replace('/designers');
    router.refresh();
  };

  return (
    <details className="relative shrink-0">
      <summary aria-label="프로필 메뉴" className={summaryClassName}>
        {trigger === 'icon' ? <Icon src="/icons/user.svg" width={16} height={16} /> : null}
      </summary>

      <div
        role="menu"
        aria-label="프로필"
        className="absolute right-0 top-[calc(100%+8px)] z-50 flex w-[220px] flex-col gap-0.5 overflow-hidden rounded-xl border border-border bg-surface p-2 shadow-[0px_6px_20px_0px_rgba(0,0,0,0.08)]"
      >
        <div className="flex w-full flex-col gap-0.5 overflow-hidden px-3 py-2.5">
          <p className="text-[15px] font-bold text-foreground">{nameLabel}</p>
          <p className="text-xs text-muted">마이페이지</p>
        </div>

        <div className="h-px w-full bg-border" aria-hidden />

        {MENU_ITEMS.map((item) =>
          item.href.startsWith('/') ? (
            <Link
              key={item.label}
              href={item.href}
              role="menuitem"
              className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-foreground"
            >
              <Icon src={item.icon} width={18} height={18} />
              {item.label}
            </Link>
          ) : (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-foreground"
            >
              <Icon src={item.icon} width={18} height={18} />
              {item.label}
            </button>
          ),
        )}

        <div className="h-px w-full bg-border" aria-hidden />

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            void onLogout();
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm text-muted"
        >
          <Icon src="/icons/logout.svg" width={18} height={18} />
          로그아웃
        </button>
      </div>
    </details>
  );
}
