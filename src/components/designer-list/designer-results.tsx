'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { DesignerCard } from '@/components/designer-list/designer-card';
import {
  fetchDesignerListFromClient,
  formatDesignerStudio,
  formatMinPrice,
  type DesignerListResult,
} from '@/lib/designer/api';

const PAGE_SIZE = 20;

type DesignerResultsProps = {
  initialPage: DesignerListResult;
  q?: string;
  regionSido?: string;
  regionSigungu?: string;
};

export function DesignerResults({
  initialPage,
  q,
  regionSido,
  regionSigungu,
}: DesignerResultsProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } =
    useInfiniteQuery({
      queryKey: ['designers', 'list', { q, regionSido, regionSigungu }],
      queryFn: ({ pageParam }) =>
        fetchDesignerListFromClient({
          limit: PAGE_SIZE,
          cursor: pageParam ?? undefined,
          q,
          regionSido,
          regionSigungu,
        }),
      initialPageParam: null as string | null,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
      // 첫 페이지는 서버에서 렌더링한 결과를 그대로 쓴다.
      initialData: { pages: [initialPage], pageParams: [null] },
      staleTime: Infinity,
    });

  const designers = data.pages.flatMap((page) => page.data);

  // 목록 끝 표시가 화면에 보이면 다음 페이지를 불러온다. React 19 ref cleanup으로 observer를 정리한다.
  const sentinelRef = (node: HTMLDivElement | null) => {
    if (!node || !hasNextPage || isFetchNextPageError) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !isFetchingNextPage) {
          void fetchNextPage();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  };

  if (designers.length === 0) {
    return <p className="py-10 text-center text-sm text-muted">조건에 맞는 디자이너가 없습니다.</p>;
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
        {designers.map((designer) => (
          <li key={designer.id} className="min-w-0">
            <DesignerCard
              designer={{
                id: designer.id,
                name: designer.nickname,
                studio: formatDesignerStudio(designer),
                minPriceLabel: formatMinPrice(designer.minPrice),
              }}
            />
          </li>
        ))}
      </ul>

      {isFetchNextPageError ? (
        <div className="flex flex-col items-center gap-2 py-6">
          <p className="text-sm text-muted">목록을 더 불러오지 못했습니다.</p>
          <button
            type="button"
            className="h-9 rounded-[20px] border border-border-soft bg-surface px-4 text-sm text-foreground"
            onClick={() => void fetchNextPage()}
          >
            다시 시도
          </button>
        </div>
      ) : hasNextPage ? (
        <div
          ref={sentinelRef}
          role="status"
          aria-live="polite"
          className="py-6 text-center text-sm text-muted"
        >
          {isFetchingNextPage ? '불러오는 중…' : null}
        </div>
      ) : null}
    </>
  );
}
