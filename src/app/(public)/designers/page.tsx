import type { Metadata } from 'next';
import { BottomTabBar } from '@/components/designer-list/bottom-tab-bar';
import { DesignerCard } from '@/components/designer-list/designer-card';
import { HeroSearch } from '@/components/designer-list/hero-search';
import { ResultBar } from '@/components/designer-list/result-bar';
import { SiteHeader } from '@/components/site-header';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerList, formatDesignerStudio } from '@/lib/designer/api';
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

  let designers: Awaited<ReturnType<typeof fetchDesignerList>>['data'] = [];
  let listError: string | null = null;

  try {
    const result = await fetchDesignerList({
      limit: 20,
      regionSido: params.regionSido,
      regionSigungu: params.regionSigungu,
    });
    designers = result.data;
  } catch {
    listError = '디자이너 목록을 불러오지 못했습니다.';
  }

  // BE `q` 미지원 — 현재 페이지 결과에서 닉네임만 클라 필터
  const filteredDesigners = params.q
    ? designers.filter((designer) =>
        designer.nickname.toLowerCase().includes(params.q!.toLowerCase()),
      )
    : designers;

  return (
    <>
      <SiteHeader variant={session ? 'member' : 'guest'} displayName={displayName ?? undefined} />
      <main className="flex w-full flex-1 flex-col pb-16 lg:pb-0">
        <HeroSearch
          key={`${params.q ?? ''}|${params.regionSido ?? ''}|${params.regionSigungu ?? ''}|${params.sort}`}
          initialQ={params.q ?? ''}
          initialRegionSido={params.regionSido ?? null}
          initialRegionSigungu={params.regionSigungu ?? null}
          currentSort={params.sort}
        />
        <div className="flex w-full flex-col gap-3 p-4 lg:px-[54px] lg:pb-[54px] lg:pt-7">
          <section aria-label="검색 결과" className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
            <ResultBar
              totalCount={filteredDesigners.length}
              currentSort={params.sort}
              currentQ={params.q}
              currentRegionSido={params.regionSido}
              currentRegionSigungu={params.regionSigungu}
            />
            {listError ? (
              <p className="py-10 text-center text-sm text-muted">{listError}</p>
            ) : filteredDesigners.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted">
                조건에 맞는 디자이너가 없습니다.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
                {filteredDesigners.map((designer) => (
                  <li key={designer.id} className="min-w-0">
                    <DesignerCard
                      designer={{
                        id: designer.id,
                        name: designer.nickname,
                        studio: formatDesignerStudio(designer),
                      }}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </main>
      <BottomTabBar />
    </>
  );
}
