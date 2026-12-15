'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/icon';
import type { RegionCity } from '@/components/designer-list/region-data';
import {
  buildDesignersPath,
  DESIGNER_SORT_VALUES,
  type DesignerSort,
} from '@/lib/designer/search-params';

const SORT_OPTIONS = [
  { value: 'rating', label: '평점 높은순' },
  { value: 'reviewCount', label: '리뷰 많은순' },
  { value: 'reservationCount', label: '예약 많은순' },
] as const satisfies ReadonlyArray<{ value: DesignerSort; label: string }>;

type ResultBarProps = {
  totalCount: number;
  currentSort: DesignerSort;
  currentQ?: string;
  currentRegionSido?: RegionCity;
  currentRegionSigungu?: string;
};

export function ResultBar({
  totalCount,
  currentSort,
  currentQ,
  currentRegionSido,
  currentRegionSigungu,
}: ResultBarProps) {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const selectedLabel =
    SORT_OPTIONS.find((option) => option.value === currentSort)?.label ?? '평점 높은순';

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const root = rootRef.current;
      if (!root || !(event.target instanceof Node) || root.contains(event.target)) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelectSort = (sort: DesignerSort) => {
    setOpen(false);
    if (sort === currentSort) {
      return;
    }
    router.push(
      buildDesignersPath({
        q: currentQ,
        regionSido: currentRegionSido,
        regionSigungu: currentRegionSigungu,
        sort,
      }),
    );
  };

  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-sm font-medium text-foreground lg:text-[15px]">
        <span className="lg:hidden">총 {totalCount}명</span>
        <span className="hidden lg:inline">총 {totalCount}명의 디자이너가 검색되었어요.</span>
      </p>

      <div ref={rootRef} className="relative shrink-0">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          className="flex h-9 items-center gap-1.5 rounded-[20px] border border-border-soft bg-surface px-3.5 text-sm text-foreground lg:h-10 lg:min-w-[132px] lg:justify-between lg:rounded-lg lg:px-3"
          onClick={() => setOpen((prev) => !prev)}
        >
          {selectedLabel}
          <Icon src="/icons/chevron-down.svg" width={14} height={14} className="lg:hidden" />
          <Icon
            src="/icons/chevron-down-muted.svg"
            width={14}
            height={14}
            className="hidden lg:block"
          />
        </button>

        {open ? (
          <ul
            id={listId}
            role="listbox"
            aria-label="정렬"
            className="absolute right-0 top-[calc(100%+6px)] z-50 flex min-w-full flex-col overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]"
          >
            {SORT_OPTIONS.map((option) => {
              const selected = option.value === currentSort;
              return (
                <li key={option.value} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    className={
                      selected
                        ? 'flex w-full items-center rounded-lg bg-role-selected px-3 py-2.5 text-left text-sm font-medium text-foreground'
                        : 'flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm text-foreground hover:bg-chip'
                    }
                    onClick={() => handleSelectSort(option.value)}
                  >
                    {option.label}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

export { DESIGNER_SORT_VALUES };
