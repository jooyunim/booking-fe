import type { Metadata } from 'next';
import { ServicesPanel } from '@/components/studio/services-panel';
import { StudioShell } from '@/components/studio/shell';

type StudioServicesPageProps = {
  searchParams: Promise<{ empty?: string }>;
};

export const metadata: Metadata = {
  title: '시술 관리',
  description: '등록한 시술을 관리하고 고객 노출 여부를 설정하세요.',
};

export default async function StudioServicesPage({ searchParams }: StudioServicesPageProps) {
  const params = await searchParams;
  const empty = params.empty === '1';

  return (
    <StudioShell active="services" mobileTab="services">
      <ServicesPanel empty={empty} />
    </StudioShell>
  );
}
