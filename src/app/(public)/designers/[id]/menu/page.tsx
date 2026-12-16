import type { Metadata } from 'next';
import { ServiceMenu } from '@/components/designer-detail/service-menu';
import {
  fetchDesignerById,
  fetchDesignerServices,
  formatServiceDuration,
  formatServicePrice,
} from '@/lib/designer/api';
import { fetchDesignerOrNotFound } from '@/lib/designer/fetch-designer-or-not-found';

type DesignerMenuPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: DesignerMenuPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const designer = await fetchDesignerById(id);
    return {
      title: `시술 메뉴·가격 · ${designer.nickname}`,
      description: `${designer.nickname} 디자이너의 시술 메뉴와 가격을 확인해 보세요.`,
    };
  } catch {
    return { title: '시술 메뉴·가격' };
  }
}

export default async function DesignerMenuPage({ params }: DesignerMenuPageProps) {
  const { id } = await params;

  await fetchDesignerOrNotFound(id);

  let servicesError: string | null = null;
  let items: Awaited<ReturnType<typeof fetchDesignerServices>> = [];

  try {
    items = await fetchDesignerServices(id);
  } catch {
    servicesError = '시술 목록을 불러오지 못했습니다.';
  }

  if (servicesError) {
    return <p className="py-10 text-center text-sm text-muted">{servicesError}</p>;
  }

  return (
    <ServiceMenu
      items={items.map((service) => ({
        id: service.id,
        name: service.name,
        duration: formatServiceDuration(service.durationMinutes),
        price: formatServicePrice(service.price),
      }))}
    />
  );
}
