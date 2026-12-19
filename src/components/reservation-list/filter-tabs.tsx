import Link from 'next/link';

export type FilterTab = {
  id: string;
  label: string;
  href: string;
  active: boolean;
};

type FilterTabsProps = {
  tabs: readonly FilterTab[];
};

export function FilterTabs({ tabs }: FilterTabsProps) {
  return (
    <nav
      aria-label="예약 상태 필터"
      className="-mx-4 flex items-start gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.id}
          href={tab.href}
          replace
          scroll={false}
          aria-current={tab.active ? 'page' : undefined}
          className={`shrink-0 rounded-[20px] px-3.5 py-2 text-[13px] leading-normal ${
            tab.active
              ? 'bg-accent font-medium text-white'
              : 'border border-border-soft bg-surface font-normal text-foreground'
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
