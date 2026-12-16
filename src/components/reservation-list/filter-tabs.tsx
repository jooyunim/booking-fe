const TABS = [
  { id: 'all', label: '전체 8', active: true },
  { id: 'confirmed', label: '확정 5', active: false },
  { id: 'completed', label: '완료 1', active: false },
  { id: 'canceled', label: '취소 1', active: false },
  { id: 'no_show', label: '노쇼 1', active: false },
] as const;

export function FilterTabs() {
  return (
    <div
      role="tablist"
      aria-label="예약 상태 필터"
      className="-mx-4 flex items-start gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
    >
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.active}
          className={`shrink-0 rounded-[20px] px-3.5 py-2 text-[13px] leading-normal ${
            tab.active
              ? 'bg-accent font-medium text-white'
              : 'border border-border-soft bg-surface font-normal text-foreground'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
