import type { Metadata } from 'next';
import { DESIGNER_DETAIL } from '@/components/designer-detail/data';
import { ShopInfo, type ShopInfoData } from '@/components/designer-detail/shop-info';

export const metadata: Metadata = {
  title: `매장 정보 · ${DESIGNER_DETAIL.name}`,
  description: '김소연 디자이너의 매장 정보와 영업시간을 확인해 보세요.',
};

const SHOP_INFO: ShopInfoData = {
  intro:
    '7년간 강남에서 활동하며 손질이 쉬운 숏컷과 레이어드컷을 주로 합니다. 상담을 충분히 하고 얼굴형과 모질에 맞춰 제안드려요.',
  storeName: '어반헤어 스튜디오',
  address: '서울 강남구 테헤란로 123, 2층',
  hours: [
    { label: '월 – 금', value: '10:00 – 20:00' },
    { label: '토', value: '10:00 – 18:00' },
    { label: '일', value: '휴무', muted: true, danger: true },
  ],
  hoursNotice: '마지막 예약은 영업 종료 30분 전까지 가능해요.',
  exceptions: [
    { date: '12월 24일 (목)', note: '휴무' },
    { date: '12월 31일 (목)', note: '단축 영업 10:00 – 15:00' },
  ],
  cancelPolicy: '예약일 3일 전까지 취소할 수 있고, 전액 환불돼요.',
  cancelNote: '기한이 지나면 취소 버튼이 비활성화돼요. 문의가 필요하면 매장에 연락해 주세요.',
};

export default function DesignerShopPage() {
  return <ShopInfo data={SHOP_INFO} />;
}
