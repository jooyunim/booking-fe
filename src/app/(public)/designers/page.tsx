import type { Metadata } from 'next';
import { BottomTabBar } from '@/components/designer-list/bottom-tab-bar';
import { DesignerCard, type DesignerCardData } from '@/components/designer-list/designer-card';
import { FilterSidebar } from '@/components/designer-list/filter-sidebar';
import { HeroSearch } from '@/components/designer-list/hero-search';
import { ResultBar } from '@/components/designer-list/result-bar';
import { StyleChips } from '@/components/designer-list/style-chips';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '디자이너 찾기',
  description: '스타일과 취향에 맞는 헤어디자이너를 찾아보세요.',
};

const DESIGNERS: readonly DesignerCardData[] = [
  {
    name: '김소연 디자이너',
    studio: '어반헤어 스튜디오 · 역삼동',
    tags: ['숏컷', '레이어드컷', '염색'],
    ratingSummary: '4.9 (리뷰 243) · 시술가 50,000원~',
    extraPhotoCount: 5,
  },
  {
    name: '이준호 디자이너',
    studio: '헤어프렌즈 · 청담동',
    tags: ['펌', '디자인컷', '남성컷'],
    ratingSummary: '4.8 (리뷰 187) · 시술가 40,000원~',
    extraPhotoCount: 4,
  },
  {
    name: '박지은 디자이너',
    studio: '뷰티온 헤어살롱 · 압구정동',
    tags: ['펌', '염색', '클리닉'],
    ratingSummary: '4.9 (리뷰 320) · 시술가 60,000원~',
    extraPhotoCount: 3,
  },
];

export default function DesignersPage() {
  return (
    <>
      <SiteHeader variant="member" />
      <main className="flex w-full flex-1 flex-col pb-16 md:pb-0">
        <HeroSearch />
        <div className="flex w-full flex-col gap-3 p-4 md:flex-row md:items-start md:gap-7 md:px-[54px] md:pb-[54px] md:pt-7">
          <StyleChips />
          <FilterSidebar />
          <section aria-label="검색 결과" className="flex min-w-0 flex-1 flex-col gap-3 md:gap-4">
            <ResultBar totalCount={128} />
            <ul className="flex flex-col gap-3 md:gap-4">
              {DESIGNERS.map((designer) => (
                <li key={designer.name}>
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
