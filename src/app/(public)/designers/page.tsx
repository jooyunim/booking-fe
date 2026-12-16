import type { Metadata } from 'next';
import { BottomTabBar } from '@/components/designer-list/bottom-tab-bar';
import { DesignerResults } from '@/components/designer-list/designer-results';
import { HeroSearch } from '@/components/designer-list/hero-search';
import { ResultBar } from '@/components/designer-list/result-bar';
import { SiteHeader } from '@/components/site-header';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerList, type DesignerListResult } from '@/lib/designer/api';
import { parseDesignerListSearchParams } from '@/lib/designer/search-params';

export const metadata: Metadata = {
  title: '디자이너 찾기',
  description: '지역과 닉네임으로 헤어디자이너를 찾아보세요.',
};

type DesignersPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function DesignersPage({ searchParams }: DesignersPageProps) {
  const session = await getSession();
  const displayName = session?.nickname ?? session?.name;
  const params = parseDesignerListSearchParams(await searchParams);

  let initialPage: DesignerListResult | null = null;

  try {
    initialPage = await fetchDesignerList({
      limit: 20,
      q: params.q,
      regionSido: params.regionSido,
      regionSigungu: params.regionSigungu,
    });
  } catch {
    initialPage = null;
  }

  return (
    <>
      <SiteHeader variant={session ? 'member' : 'guest'} displayName={displayName ?? undefined} />
      <main className="flex w-full flex-1 flex-col pb-16 lg:pb-0">
        <HeroSearch
          key={`${params.q ?? ''}|${params.regionSido ?? ''}|${params.regionSigungu ?? ''}`}
          initialQ={params.q ?? ''}
          initialRegionSido={params.regionSido ?? null}
          initialRegionSigungu={params.regionSigungu ?? null}
        />
        <div className="flex w-full flex-col gap-3 p-4 lg:px-[54px] lg:pb-[54px] lg:pt-7">
          <section aria-label="검색 결과" className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
            {initialPage ? (
              <>
                <ResultBar totalCount={initialPage.totalCount} />
                <DesignerResults
                  key={`${params.q ?? ''}|${params.regionSido ?? ''}|${params.regionSigungu ?? ''}`}
                  initialPage={initialPage}
                  q={params.q}
                  regionSido={params.regionSido}
                  regionSigungu={params.regionSigungu}
                />
              </>
            ) : (
              <p className="py-10 text-center text-sm text-muted">
                디자이너 목록을 불러오지 못했습니다.
              </p>
            )}
          </section>
        </div>
      </main>
      <BottomTabBar />
    </>
  );
}
