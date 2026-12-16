import type { Metadata } from 'next';
import { ServiceForm } from '@/components/studio/service-form';

export const metadata: Metadata = {
  title: '시술 추가',
  description: '새로운 시술을 등록하세요.',
};

export default function StudioServiceNewPage() {
  return (
    <>
      <h1 className="sr-only">시술 추가</h1>
      <ServiceForm mode="create" layout="mobile" />
    </>
  );
}
