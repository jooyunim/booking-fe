import type { Metadata } from 'next';
import { DESIGNER_DETAIL } from '@/components/designer-detail/data';
import { PortfolioGrid } from '@/components/designer-detail/portfolio-grid';
import { StyleFilter } from '@/components/designer-detail/style-filter';

export const metadata: Metadata = {
  title: `${DESIGNER_DETAIL.name}`,
  description: '김소연 디자이너의 포트폴리오와 시술 정보를 확인해 보세요.',
};

export default function DesignerPortfolioPage() {
  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <StyleFilter />
      <PortfolioGrid />
    </div>
  );
}
