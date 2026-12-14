import { Icon } from '@/components/icon';

type ResultBarProps = {
  totalCount: number;
};

export function ResultBar({ totalCount }: ResultBarProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-sm font-medium text-foreground md:text-[15px]">
        <span className="md:hidden">총 {totalCount}명</span>
        <span className="hidden md:inline">총 {totalCount}명의 디자이너가 검색되었어요.</span>
      </p>

      {/* Mobile controls */}
      <div className="flex items-center gap-2 md:hidden">
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-[20px] border border-border-soft bg-surface px-3.5 py-1.5"
        >
          <Icon src="/icons/sliders-horizontal.svg" width={14} height={14} />
          <span className="text-sm text-foreground">필터</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-1.5 rounded-[20px] border border-border-soft bg-surface px-3.5 py-1.5"
        >
          <span className="text-sm text-foreground">추천순</span>
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </button>
      </div>

      {/* Desktop controls */}
      <div className="hidden items-center gap-3 md:flex">
        <button
          type="button"
          className="flex h-10 w-24 items-center justify-between rounded-lg border border-border-soft bg-surface px-3"
        >
          <span className="text-sm text-foreground">추천순</span>
          <Icon src="/icons/chevron-down-muted.svg" width={14} height={14} />
        </button>

        <div className="flex gap-1.5" role="group" aria-label="보기 방식">
          <button
            type="button"
            aria-label="그리드 보기"
            aria-pressed="true"
            className="flex size-[38px] items-center justify-center rounded-lg bg-accent"
          >
            <Icon src="/icons/layout-grid.svg" width={15} height={15} />
          </button>
          <button
            type="button"
            aria-label="리스트 보기"
            aria-pressed="false"
            className="flex size-[38px] items-center justify-center rounded-lg border border-border-soft bg-surface"
          >
            <Icon src="/icons/list.svg" width={15} height={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
