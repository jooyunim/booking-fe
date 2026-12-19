import Link from 'next/link';
import { Icon } from '@/components/icon';
import { UnreadDot } from '@/components/notifications/unread-dot';
import { StudioProfileMenu } from '@/components/studio/profile-menu';

function StudioNotification() {
  return (
    <Link
      href="/studio/notifications"
      aria-label="알림"
      className="relative flex size-[26px] shrink-0 items-center justify-center md:size-6"
    >
      <Icon src="/icons/bell.svg" width={20} height={20} />
      <UnreadDot className="right-0 top-px size-[9px]" />
    </Link>
  );
}

function StudioAccountActions({ className }: { className?: string }) {
  return (
    <div className={`flex shrink-0 items-center ${className ?? ''}`}>
      <StudioNotification />
      <StudioProfileMenu />
    </div>
  );
}

export function StudioHeader() {
  return (
    <header className="hidden h-[72px] w-full shrink-0 items-center justify-between bg-surface px-14 md:flex">
      <div className="flex items-center gap-2.5 overflow-hidden">
        <Link href="/" className="shrink-0 text-[28px] font-bold leading-normal text-brand">
          mood.
        </Link>
        <span className="overflow-hidden rounded-xl bg-chip px-2.5 py-1 text-xs font-medium leading-normal text-brand">
          디자이너 센터
        </span>
      </div>

      <StudioAccountActions className="gap-5" />
    </header>
  );
}

export type StudioMobileHeaderProps = {
  title: string;
  titleId?: string;
  backHref?: string;
  showBack?: boolean;
};

export function StudioMobileHeader({
  title,
  titleId,
  backHref,
  showBack = false,
}: StudioMobileHeaderProps) {
  const showBackControl = Boolean(backHref) || showBack;

  const backControl = backHref ? (
    <Link href={backHref} aria-label="뒤로가기" className="shrink-0">
      <Icon src="/icons/chevron-left.svg" width={24} height={24} />
    </Link>
  ) : (
    <button type="button" aria-label="뒤로가기" className="shrink-0">
      <Icon src="/icons/chevron-left.svg" width={24} height={24} />
    </button>
  );

  return (
    <header className="relative z-50 flex h-14 w-full shrink-0 items-center justify-between gap-3 bg-surface px-4 md:hidden">
      {showBackControl ? (
        <div className="flex min-w-0 items-center gap-2 overflow-hidden">
          {backControl}
          <p
            id={titleId}
            className="min-w-0 truncate text-[17px] font-bold leading-normal text-foreground"
          >
            {title}
          </p>
        </div>
      ) : (
        <h1
          id={titleId}
          className="min-w-0 truncate text-[17px] font-bold leading-normal text-foreground"
        >
          {title}
        </h1>
      )}

      <StudioAccountActions className="gap-3" />
    </header>
  );
}
