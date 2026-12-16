import type { Metadata } from 'next';
import { PortfolioGrid } from '@/components/designer-detail/portfolio-grid';
import { StyleFilter } from '@/components/designer-detail/style-filter';
import { isApiError } from '@/lib/api/client';
import { fetchDesignerById } from '@/lib/designer/api';

type DesignerPortfolioPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: DesignerPortfolioPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const designer = await fetchDesignerById(id);
    return {
      title: designer.nickname,
      description: `${designer.nickname} 디자이너의 포트폴리오와 시술 정보를 확인해 보세요.`,
    };
  } catch (error) {
    if (isApiError(error) && (error.status === 404 || error.code === 'DESIGNER_NOT_FOUND')) {
      return { title: '디자이너' };
    }
    return { title: '디자이너' };
  }
}

export default function DesignerPortfolioPage() {
  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <StyleFilter />
      <PortfolioGrid />
    </div>
  );
}
