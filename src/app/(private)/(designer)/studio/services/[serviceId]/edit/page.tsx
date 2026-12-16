import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceForm } from '@/components/studio/service-form';
import { findService } from '@/components/studio/services-data';

type StudioServiceEditPageProps = {
  params: Promise<{ serviceId: string }>;
};

export async function generateMetadata({ params }: StudioServiceEditPageProps): Promise<Metadata> {
  const { serviceId } = await params;
  const service = findService(serviceId);

  if (!service) {
    return {
      title: '시술 수정',
    };
  }

  return {
    title: `${service.name} 수정`,
    description: `${service.name} 시술 정보를 수정하세요.`,
  };
}

export default async function StudioServiceEditPage({ params }: StudioServiceEditPageProps) {
  const { serviceId } = await params;
  const service = findService(serviceId);

  if (!service) {
    notFound();
  }

  return (
    <>
      <h1 className="sr-only">시술 수정</h1>
      <ServiceForm mode="edit" layout="mobile" service={service} />
    </>
  );
}
