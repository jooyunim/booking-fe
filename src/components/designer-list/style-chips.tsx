const STYLE_CHIPS = [
  { label: '전체', active: true },
  { label: '숏컷', active: false },
  { label: '레이어드', active: false },
  { label: '히피펌', active: false },
] as const;

export function StyleChips() {
  return (
    <ul className="flex gap-2 overflow-x-auto md:hidden" aria-label="스타일 빠른 필터">
      {STYLE_CHIPS.map((chip) => (
        <li key={chip.label} className="shrink-0">
          <button
            type="button"
            aria-pressed={chip.active}
            className={
              chip.active
                ? 'rounded-2xl bg-accent px-3.5 py-1.5 text-sm text-white'
                : 'rounded-[20px] border border-border-soft bg-surface px-3.5 py-1.5 text-sm text-foreground'
            }
          >
            {chip.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
