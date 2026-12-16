'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type ContentTabsProps = {
  designerId: string;
};

type TabItem = {
  label: string;
  mobileLabel?: string;
  href: string;
  isActive: (pathname: string, base: string) => boolean;
};

export function ContentTabs({ designerId }: ContentTabsProps) {
  const pathname = usePathname();
  const base = `/designers/${designerId}`;

  const tabs: readonly TabItem[] = [
    {
      label: '포트폴리오',
      href: base,
      isActive: (path, tabBase) => path === tabBase,
    },
    {
      label: '시술 메뉴·가격',
      mobileLabel: '시술 메뉴',
      href: `${base}/menu`,
      isActive: (path, tabBase) => path === `${tabBase}/menu`,
    },
    {
      label: '리뷰 243',
      href: `${base}/reviews`,
      isActive: (path, tabBase) => path === `${tabBase}/reviews`,
    },
    {
      label: '매장 정보',
      href: `${base}/shop`,
      isActive: (path, tabBase) => path === `${tabBase}/shop`,
    },
  ];

  return (
    <nav aria-label="상세 탭" className="w-full overflow-x-auto">
      <ul className="flex gap-5 md:gap-8">
        {tabs.map((tab) => {
          const active = tab.isActive(pathname, base);
          const className = `flex flex-col items-start gap-2 pt-1 text-sm md:gap-2.5 md:pt-1.5 md:text-base ${
            active ? 'font-bold text-foreground' : 'font-normal text-muted'
          }`;

          const label = (
            <>
              {tab.mobileLabel ? (
                <>
                  <span className="md:hidden">{tab.mobileLabel}</span>
                  <span className="hidden md:inline">{tab.label}</span>
                </>
              ) : (
                tab.label
              )}
              <span
                className={`h-[3px] w-full ${active ? 'bg-accent' : 'bg-transparent'}`}
                aria-hidden
              />
            </>
          );

          return (
            <li key={tab.label} className="shrink-0">
              <Link
                href={tab.href}
                className={className}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
