import Link from 'next/link';
import { Icon } from '@/components/icon';
import { UnreadDot } from '@/components/notifications/unread-dot';
import { ProfileMenu } from './profile-menu';

const NAV_ITEMS = [
  { label: '디자이너 찾기', href: '/designers' },
  { label: '예약 내역', href: '/reservations' },
] as const;

export type SiteHeaderProps = {
  variant?: 'guest' | 'member';
  activeHref?: string;
  /** href가 중복(#)일 때 라벨로 활성 탭을 지정 */
  activeLabel?: string;
  displayName?: string;
};

export function SiteHeader({
  variant = 'guest',
  activeHref = '/designers',
  activeLabel,
  displayName,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-[60px] w-full shrink-0 items-center justify-between bg-surface px-4 md:h-[78px] md:px-14">
      <Link href="/" className="shrink-0 text-[26px] font-bold text-brand md:text-[30px]">
        mood.
      </Link>

      <nav aria-label="주요 메뉴" className="hidden items-center gap-14 md:flex">
        {NAV_ITEMS.map((item) => {
          const active = activeLabel ? item.label === activeLabel : item.href === activeHref;
          const className = `flex flex-col items-center gap-2.5 pt-[26px] text-base text-foreground ${
            active ? 'font-medium' : 'font-normal'
          }`;

          const content = (
            <>
              {item.label}
              <span
                className={`h-0.5 w-full ${active ? 'bg-accent' : 'bg-transparent'}`}
                aria-hidden
              />
            </>
          );

          if (item.href.startsWith('/')) {
            return (
              <Link
                key={item.label}
                href={item.href}
                className={className}
                aria-current={active ? 'page' : undefined}
              >
                {content}
              </Link>
            );
          }

          return (
            <a
              key={item.label}
              href={item.href}
              className={className}
              aria-current={active ? 'page' : undefined}
            >
              {content}
            </a>
          );
        })}
      </nav>

      <div className="md:hidden">
        {variant === 'member' ? (
          <MemberMobileActions displayName={displayName} />
        ) : (
          <GuestMobileActions />
        )}
      </div>

      <div className="hidden md:block">
        {variant === 'member' ? <MemberAccount displayName={displayName} /> : <GuestAccount />}
      </div>
    </header>
  );
}

/** Figma: Header 로그인 전 모바일 — menu */
function GuestMobileActions() {
  return (
    <Link href="/login" aria-label="메뉴" className="shrink-0">
      <Icon src="/icons/menu-list.svg" width={21} height={21} />
    </Link>
  );
}

/** Figma: Header (로그인 후) 모바일 — bell + avatar */
function MemberMobileActions({ displayName }: { displayName?: string }) {
  return (
    <div className="flex h-8 items-center gap-4">
      <Link href="/notifications" aria-label="알림" className="relative shrink-0">
        <Icon src="/icons/bell.svg" width={26} height={26} />
        <UnreadDot className="right-0.5 top-0.5 size-[9px]" />
      </Link>
      <ProfileMenu trigger="avatar" displayName={displayName} />
    </div>
  );
}

function GuestAccount() {
  return (
    <div className="flex items-center gap-[18px]">
      <Link href="/login" className="shrink-0 text-[13px] text-muted">
        로그인 / 회원가입
      </Link>
      <Link
        href="/login"
        aria-label="프로필"
        className="flex size-8 shrink-0 items-center justify-center rounded-2xl border border-foreground"
      >
        <Icon src="/icons/user.svg" width={16} height={16} />
      </Link>
    </div>
  );
}

function MemberAccount({ displayName }: { displayName?: string }) {
  return (
    <div className="flex items-center gap-5">
      <button type="button" aria-label="찜 목록" className="shrink-0">
        <Icon src="/icons/heart.svg" width={20} height={20} />
      </button>
      <Link href="/notifications" aria-label="알림" className="relative shrink-0">
        <Icon src="/icons/bell.svg" width={24} height={24} />
        <UnreadDot className="right-0.5 top-0.5 size-2" />
      </Link>
      <ProfileMenu displayName={displayName} />
    </div>
  );
}
