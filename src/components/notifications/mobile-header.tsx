import Link from 'next/link';
import { Icon } from '@/components/icon';

type MobileHeaderProps = {
  title: string;
  backHref?: string;
};

export function MobileHeader({ title, backHref }: MobileHeaderProps) {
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
    <header className="flex h-14 w-full shrink-0 items-center justify-between bg-surface px-4 md:hidden">
      <div className="flex items-center gap-2">
        {backControl}
        <p className="text-[17px] font-bold leading-normal text-foreground">{title}</p>
      </div>
      <button type="button" aria-label="알림" className="shrink-0">
        <Icon src="/icons/bell.svg" width={26} height={26} />
      </button>
    </header>
  );
}
