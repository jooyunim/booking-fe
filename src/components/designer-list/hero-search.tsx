import { Icon } from '@/components/icon';

export function HeroSearch() {
  return (
    <section className="flex w-full shrink-0 flex-col bg-hero px-5 py-5 md:px-[76px] md:pb-[30px] md:pt-12">
      <h1 className="text-[22px] font-normal leading-normal text-foreground md:text-[42px]">
        나에게 맞는
        <br />
        헤어디자이너를 찾아보세요.
      </h1>
      <p className="mt-7 hidden text-lg text-muted md:block">
        스타일과 취향에 맞는 디자이너를 만나보세요.
      </p>

      {/* Mobile search */}
      <div className="mt-3.5 flex h-12 w-full items-center gap-2 rounded-3xl border border-border-soft bg-surface px-[18px] md:hidden">
        <Icon src="/icons/search-muted.svg" width={17} height={17} />
        <span className="text-sm text-placeholder">지역 · 스타일 · 날짜 검색</span>
      </div>

      {/* Desktop search */}
      <div className="mt-[42px] hidden h-[60px] w-full max-w-[1386px] items-center gap-5 rounded-[30px] border border-border-soft bg-surface px-6 md:flex">
        <button type="button" className="flex shrink-0 items-center gap-2">
          <Icon src="/icons/map-pin.svg" width={18} height={18} />
          <span className="text-[15px] text-foreground">지역 선택</span>
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </button>

        <span className="h-7 w-px shrink-0 bg-border-soft" aria-hidden />

        <label className="flex min-w-0 flex-1 items-center gap-2">
          <Icon src="/icons/search-muted.svg" width={18} height={18} />
          <span className="sr-only">디자이너, 스타일 검색</span>
          <input
            type="text"
            readOnly
            placeholder="디자이너, 스타일을 검색해보세요"
            className="w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-placeholder"
          />
        </label>

        <button type="button" className="flex shrink-0 items-center gap-2">
          <span className="text-[15px] text-foreground">날짜 선택</span>
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </button>

        <button
          type="button"
          className="shrink-0 rounded-[22px] bg-accent px-14 py-3 text-[15px] font-medium text-white"
        >
          검색
        </button>
      </div>
    </section>
  );
}
