import type { Metadata } from 'next';
import { BottomTabBar } from '@/components/designer-list/bottom-tab-bar';
import { DesignerCard, type DesignerCardData } from '@/components/designer-list/designer-card';
import { HeroSearch } from '@/components/designer-list/hero-search';
import { ResultBar } from '@/components/designer-list/result-bar';
import { SiteHeader } from '@/components/site-header';
import { getSession } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: '디자이너 찾기',
  description: '지역과 닉네임으로 헤어디자이너를 찾아보세요.',
};

const DESIGNERS: readonly DesignerCardData[] = [
  {
    id: '1',
    name: '김소연 디자이너',
    studio: '어반헤어 스튜디오 · 역삼동',
  },
  {
    id: '2',
    name: '이준호 디자이너',
    studio: '헤어프렌즈 · 청담동',
  },
  {
    id: '3',
    name: '박지은 디자이너',
    studio: '뷰티온 헤어살롱 · 압구정동',
  },
];

export default async function DesignersPage() {
  const session = await getSession();
  const displayName = session?.nickname ?? session?.name;

  return (
    <>
      <SiteHeader variant={session ? 'member' : 'guest'} displayName={displayName ?? undefined} />
      <main className="flex w-full flex-1 flex-col pb-16 lg:pb-0">
        <HeroSearch />
        <div className="flex w-full flex-col gap-3 p-4 lg:px-[54px] lg:pb-[54px] lg:pt-7">
          <section aria-label="검색 결과" className="flex min-w-0 flex-1 flex-col gap-3 lg:gap-4">
            <ResultBar totalCount={128} />
            <ul className="grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-4">
              {DESIGNERS.map((designer) => (
                <li key={designer.id} className="min-w-0">
                  <DesignerCard designer={designer} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <BottomTabBar />
    </>
  );
}
