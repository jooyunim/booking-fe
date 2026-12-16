const FILTERS = [
  { label: '전체', active: true },
  { label: '숏컷', active: false },
  { label: '레이어드', active: false },
  { label: '염색', active: false },
] as const;

export function StyleFilter() {
  return (
    <ul className="flex gap-2 overflow-x-auto" aria-label="포트폴리오 스타일 필터">
      {FILTERS.map((filter) => (
        <li key={filter.label} className="shrink-0">
          <button
            type="button"
            aria-pressed={filter.active}
            className={
              filter.active
                ? 'rounded-[18px] bg-accent px-3.5 py-[7px] text-[13px] font-medium text-white md:rounded-2xl md:py-1.5 md:text-sm md:font-normal'
                : 'rounded-[18px] border border-border-soft bg-surface px-3.5 py-[7px] text-[13px] text-foreground md:rounded-[20px] md:py-1.5 md:text-sm'
            }
          >
            {filter.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
