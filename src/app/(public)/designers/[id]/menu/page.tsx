import type { Metadata } from 'next';
import { ServiceMenu, type ServiceMenuItem } from '@/components/designer-detail/service-menu';
import { DESIGNER_DETAIL } from '@/components/designer-detail/data';

export const metadata: Metadata = {
  title: `시술 메뉴·가격 · ${DESIGNER_DETAIL.name}`,
  description: '김소연 디자이너의 시술 메뉴와 가격을 확인해 보세요.',
};

const SERVICES: readonly ServiceMenuItem[] = [
  {
    name: '커트',
    duration: '소요 60분',
    description: '손질이 쉬운 기본 커트',
    price: '50,000원',
  },
  {
    name: '레이어드컷',
    duration: '소요 60분',
    description: '얼굴형에 맞춘 레이어드 스타일',
    price: '60,000원',
  },
  {
    name: '펌',
    duration: '소요 120분',
    description: '빌드펌 · 셋팅펌',
    price: '120,000원',
  },
  {
    name: '염색',
    duration: '소요 90분',
    description: '뿌리 · 전체 염색',
    price: '100,000원',
  },
];

export default function DesignerMenuPage() {
  return <ServiceMenu items={SERVICES} />;
}
