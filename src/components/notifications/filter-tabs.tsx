const TABS = [
  { id: 'all', label: '전체 6', active: true },
  { id: 'unread', label: '안 읽음 3', active: false },
  { id: 'read', label: '읽음 3', active: false },
] as const;

export function FilterTabs() {
  return (
    <div role="tablist" aria-label="알림 필터" className="flex items-start gap-2">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.active}
          className={`rounded-[20px] px-4 py-2 text-sm leading-normal ${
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
