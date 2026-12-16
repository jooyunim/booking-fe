import type { Metadata } from 'next';
import { FilterTabs } from '@/components/reservation-list/filter-tabs';
import {
  ReservationCard,
  type ReservationCardData,
} from '@/components/reservation-list/reservation-card';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '예약 내역',
  description: '예약 내역을 확인하고 관리하세요.',
};

const RESERVATIONS: readonly ReservationCardData[] = [
  {
    id: '1',
    datetimeLabel: '12월 12일 (토) 15:00',
    summary: '김소연 디자이너 · 어반헤어 스튜디오  ·  레이어드컷 · 60분',
    status: 'confirmed',
    expanded: true,
    action: { type: 'cancel' },
    details: [
      { label: '디자이너', value: '김소연 디자이너' },
      { label: '매장', value: '어반헤어 스튜디오 · 서울 강남구' },
      { label: '시술', value: '레이어드컷 · 60분' },
      { label: '결제 금액', value: '60,000원' },
      { label: '추가사항', value: '앞머리는 짧게 잘라주세요.' },
    ],
    policyNote: {
      tone: 'info',
      placement: 'detail',
      message: '취소 정책 · 언제든 취소할 수 있고, 취소하면 전액 환불돼요.',
    },
  },
  {
    id: '2',
    datetimeLabel: '12월 19일 (토) 11:00',
    summary: '이준호 디자이너 · 헤어프렌즈  ·  펌 · 120분',
    status: 'confirmed',
    action: { type: 'cancel' },
    policyNote: {
      tone: 'info',
      placement: 'footer',
      message: '12월 16일까지 취소할 수 있어요.',
    },
  },
  {
    id: '3',
    datetimeLabel: '12월 7일 (월) 14:00',
    summary: '박지은 디자이너 · 뷰티온 헤어살롱  ·  염색 · 90분',
    status: 'confirmed',
    action: { type: 'cancel', disabled: true },
    policyNote: {
      tone: 'alert',
      placement: 'footer',
      message: '예약 3일 전까지만 취소할 수 있어요. 취소 기한이 지났어요.',
    },
  },
  {
    id: '4',
    datetimeLabel: '12월 24일 (목) 16:00',
    summary: '김소연 디자이너 · 어반헤어 스튜디오  ·  커트 · 60분',
    status: 'confirmed',
    action: { type: 'cancel' },
    policyNote: {
      tone: 'info',
      placement: 'footer',
      message: '취소하셔도 환불되지 않아요.',
    },
  },
  {
    id: '5',
    datetimeLabel: '12월 26일 (토) 13:00',
    summary: '이준호 디자이너 · 헤어프렌즈  ·  클리닉 · 40분',
    status: 'confirmed',
    action: { type: 'cancel_request' },
    policyNote: {
      tone: 'info',
      placement: 'footer',
      message: '디자이너 확인 후 취소가 처리돼요.',
    },
  },
  {
    id: '6',
    datetimeLabel: '11월 28일 (토) 15:00',
    summary: '박지은 디자이너 · 뷰티온 헤어살롱  ·  염색 · 90분',
    status: 'completed',
    action: { type: 'review' },
  },
  {
    id: '7',
    datetimeLabel: '11월 14일 (토) 12:00',
    summary: '이준호 디자이너 · 헤어프렌즈  ·  펌 · 120분',
    status: 'canceled',
  },
  {
    id: '8',
    datetimeLabel: '11월 2일 (월) 10:30',
    summary: '김소연 디자이너 · 어반헤어 스튜디오  ·  커트 · 60분',
    status: 'no_show',
  },
];

export default function ReservationsPage() {
  return (
    <>
      <SiteHeader variant="member" activeHref="/reservations" />

      <main className="flex w-full flex-1 flex-col items-center p-4 md:px-0 md:py-10">
        <section
          aria-label="예약 내역"
          className="flex w-full max-w-[960px] flex-col gap-3.5 md:gap-5"
        >
          <h1 className="sr-only md:not-sr-only md:text-[28px] md:font-bold md:leading-normal md:text-foreground">
            예약 내역
          </h1>

          <FilterTabs />

          <ul className="flex w-full flex-col gap-4 md:gap-5">
            {RESERVATIONS.map((reservation) => (
              <li key={reservation.id} className="w-full">
                <ReservationCard reservation={reservation} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
