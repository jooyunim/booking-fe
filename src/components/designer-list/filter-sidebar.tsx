import { Icon } from '@/components/icon';

const SPECIALTIES = ['커트', '펌', '염색', '클리닉'] as const;
const STYLES = ['숏컷', '레이어드', '히피펌', '단발'] as const;

function FilterSelect({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex h-10 min-w-0 flex-1 items-center justify-between rounded-lg border border-border-soft bg-surface px-3"
    >
      <span className="text-sm text-foreground">{label}</span>
      <Icon src="/icons/chevron-down-muted.svg" width={14} height={14} />
    </button>
  );
}

export function FilterSidebar() {
  return (
    <aside
      aria-label="검색 필터"
      className="hidden w-[304px] shrink-0 flex-col gap-5 rounded-2xl border border-border bg-surface p-[22px] md:flex"
    >
      <section className="flex w-full flex-col gap-2.5">
        <h2 className="text-[15px] font-bold text-foreground">지역</h2>
        <div className="flex w-full gap-2.5">
          <FilterSelect label="서울시" />
          <FilterSelect label="강남구" />
        </div>
      </section>

      <section className="flex w-full flex-col gap-2.5">
        <h2 className="text-[15px] font-bold text-foreground">전문 분야</h2>
        <ul className="flex gap-1.5">
          {SPECIALTIES.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="rounded-[20px] border border-border-soft bg-surface px-3.5 py-1.5 text-sm text-foreground"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex w-full flex-col gap-2.5">
        <h2 className="text-[15px] font-bold text-foreground">스타일</h2>
        <ul className="flex gap-2">
          {STYLES.map((item) => (
            <li key={item} className="flex flex-col items-center gap-1.5">
              <div className="size-[58px] rounded-lg bg-photo" aria-hidden />
              <span className="text-xs text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex w-full flex-col gap-2.5">
        <h2 className="text-[15px] font-bold text-foreground">가격대</h2>
        <div className="flex w-full items-center gap-2">
          <FilterSelect label="전체" />
          <span className="shrink-0 text-sm text-muted">~</span>
          <FilterSelect label="전체" />
        </div>
      </section>

      <section className="flex w-full flex-col gap-2.5">
        <h2 className="text-[15px] font-bold text-foreground">경력</h2>
        <button
          type="button"
          className="flex h-10 w-full items-center justify-between rounded-lg border border-border-soft bg-surface px-3"
        >
          <span className="text-sm text-foreground">전체</span>
          <Icon src="/icons/chevron-down-muted.svg" width={14} height={14} />
        </button>
      </section>

      <section className="flex w-full items-center justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-[15px] font-bold text-foreground">예약 가능</h2>
          <p className="text-[13px] text-muted">예약 가능한 디자이너만 보기</p>
        </div>
        <Icon src="/icons/toggle.svg" width={44} height={24} alt="꺼짐" />
      </section>

      <button
        type="button"
        className="flex w-full items-center justify-center rounded-[10px] border border-border-soft bg-surface px-7 py-3"
      >
        <span className="flex items-center gap-2">
          <Icon src="/icons/rotate-ccw.svg" width={17} height={17} />
          <span className="text-sm font-medium text-foreground">필터 초기화</span>
        </span>
      </button>
    </aside>
  );
}
