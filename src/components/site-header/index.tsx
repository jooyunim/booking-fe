import Link from 'next/link';
import { Icon } from '@/components/icon';
import { ProfileMenu } from './profile-menu';

const NAV_ITEMS = [
  { label: '디자이너 찾기', href: '/designers' },
  { label: '스타일 둘러보기', href: '#' },
  { label: '예약 내역', href: '/reservations' },
] as const;

export type SiteHeaderProps = {
  variant?: 'guest' | 'member';
  activeHref?: string;
  /** href가 중복(#)일 때 라벨로 활성 탭을 지정 */
  activeLabel?: string;
};

export function SiteHeader({
  variant = 'guest',
  activeHref = '/designers',
  activeLabel,
}: SiteHeaderProps) {
  return (
    <header className="relative z-40 flex h-[60px] w-full shrink-0 items-center justify-between bg-surface px-4 md:h-[78px] md:px-14">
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
        {variant === 'member' ? <MemberMobileActions /> : <GuestMobileActions />}
      </div>

      <div className="hidden md:block">
        {variant === 'member' ? <MemberAccount /> : <GuestAccount />}
      </div>
    </header>
  );
}

/** Figma: Header 로그인 전 모바일 — search + menu */
function GuestMobileActions() {
  return (
    <div className="flex items-center gap-4">
      <button type="button" aria-label="검색" className="shrink-0">
        <Icon src="/icons/search-21.svg" width={21} height={21} />
      </button>
      <button type="button" aria-label="메뉴" className="shrink-0">
        <Icon src="/icons/menu-list.svg" width={21} height={21} />
      </button>
    </div>
  );
}

/** Figma: Header (로그인 후) 모바일 — search + bell(unread) + avatar */
function MemberMobileActions() {
  return (
    <div className="flex h-8 items-center gap-4">
      <button type="button" aria-label="검색" className="shrink-0">
        <Icon src="/icons/search-21.svg" width={22} height={22} />
      </button>
      <button type="button" aria-label="알림" className="shrink-0">
        <Icon src="/icons/bell.svg" width={26} height={26} />
      </button>
      <ProfileMenu trigger="avatar" />
    </div>
  );
}

function GuestAccount() {
  return (
    <div className="flex items-center gap-[18px]">
      <button type="button" aria-label="검색" className="shrink-0">
        <Icon src="/icons/search.svg" width={19} height={19} />
      </button>
      <button type="button" className="shrink-0 text-[13px] text-muted">
        로그인 / 회원가입
      </button>
      <button
        type="button"
        aria-label="프로필"
        className="flex size-8 shrink-0 items-center justify-center rounded-2xl border border-foreground"
      >
        <Icon src="/icons/user.svg" width={16} height={16} />
      </button>
    </div>
  );
}

function MemberAccount() {
  return (
    <div className="flex items-center gap-5">
      <button type="button" aria-label="검색" className="shrink-0">
        <Icon src="/icons/search.svg" width={20} height={20} />
      </button>
      <button type="button" aria-label="찜 목록" className="shrink-0">
        <Icon src="/icons/heart.svg" width={20} height={20} />
      </button>
      <button type="button" aria-label="알림" className="shrink-0">
        <Icon src="/icons/bell.svg" width={24} height={24} />
      </button>
      <ProfileMenu />
    </div>
  );
}
