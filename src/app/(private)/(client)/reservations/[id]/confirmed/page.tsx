import type { Metadata } from 'next';
import {
  ConfirmationCard,
  type ConfirmationRow,
} from '@/components/reservation-confirmed/confirmation-card';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '예약 완료',
  description: '예약이 완료되었습니다. 예약 내용을 확인해 주세요.',
};

const SUMMARY_ROWS: readonly ConfirmationRow[] = [
  { label: '디자이너', value: '김소연 디자이너' },
  { label: '시술', value: '레이어드컷 · 60분' },
  { label: '날짜', value: '12월 12일 (토)' },
  { label: '시간', value: '15:00' },
  { label: '추가사항', value: '앞머리는 짧게 잘라주세요.' },
];

export default function ReservationConfirmedPage() {
  return (
    <>
      <SiteHeader variant="member" activeLabel="예약 내역" />

      <main className="flex w-full flex-1 flex-col items-center px-4 py-8 md:px-0 md:py-16">
        <ConfirmationCard
          title="예약이 완료됐어요"
          description="예약 내용을 확인해 주세요. 알림으로도 알려드려요."
          rows={SUMMARY_ROWS}
          primaryLabel="예약 내역 보기"
          secondaryLabel="홈으로"
        />
      </main>
    </>
  );
}
