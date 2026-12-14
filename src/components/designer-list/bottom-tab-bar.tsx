import Link from 'next/link';

const TABS = [
  { label: '디자이너 찾기', href: '/designers', active: true },
  { label: '스타일', href: '#', active: false },
  { label: '예약', href: '#', active: false },
  { label: '내 정보', href: '#', active: false },
] as const;

export function BottomTabBar() {
  return (
    <nav
      aria-label="하단 메뉴"
      className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-between border-t border-border bg-surface px-6 md:hidden"
    >
      {TABS.map((tab) => {
        const className = `text-xs ${
          tab.active ? 'font-bold text-accent' : 'font-normal text-muted'
        }`;

        if (tab.href.startsWith('/')) {
          return (
            <Link
              key={tab.label}
              href={tab.href}
              className={className}
              aria-current={tab.active ? 'page' : undefined}
            >
              {tab.label}
            </Link>
          );
        }

        return (
          <a key={tab.label} href={tab.href} className={className}>
            {tab.label}
          </a>
        );
      })}
    </nav>
  );
}
