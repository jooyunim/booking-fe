import type { Metadata } from 'next';
import { BottomCta } from '@/components/reservation-new/bottom-cta';
import { DateSection, type CalendarDay } from '@/components/reservation-new/date-section';
import { NoteSection } from '@/components/reservation-new/note-section';
import { MobileHeader } from '@/components/notifications/mobile-header';
import { ServiceSection, type ServiceOption } from '@/components/reservation-new/service-section';
import { SummaryPanel } from '@/components/reservation-new/summary-panel';
import { TimeSection, type TimeSlot } from '@/components/reservation-new/time-section';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '예약하기',
  description: '시술과 일시를 선택해 예약하세요.',
};

const SERVICES: readonly ServiceOption[] = [
  {
    id: 'cut',
    name: '커트',
    durationLabel: '소요시간 60분',
    priceLabel: '50,000원',
  },
  {
    id: 'layered',
    name: '레이어드컷',
    durationLabel: '소요시간 60분',
    priceLabel: '60,000원',
  },
  {
    id: 'perm',
    name: '펌',
    durationLabel: '소요시간 120분',
    priceLabel: '120,000원',
  },
  {
    id: 'color',
    name: '염색',
    durationLabel: '소요시간 90분',
    priceLabel: '100,000원',
  },
  {
    id: 'clinic',
    name: '클리닉',
    durationLabel: '소요시간 40분',
    priceLabel: '40,000원',
  },
];

const CALENDAR_WEEKS: readonly (readonly CalendarDay[])[] = [
  [
    { day: null },
    { day: null },
    { day: 1, state: 'muted' },
    { day: 2, state: 'muted' },
    { day: 3, state: 'muted' },
    { day: 4, state: 'muted' },
    { day: 5, state: 'today' },
  ],
  [
    { day: 6, state: 'muted' },
    { day: 7, state: 'available' },
    { day: 8, state: 'available' },
    { day: 9, state: 'available' },
    { day: 10, state: 'available' },
    { day: 11, state: 'available' },
    { day: 12, state: 'selected' },
  ],
  [
    { day: 13, state: 'muted' },
    { day: 14, state: 'available' },
    { day: 15, state: 'available' },
    { day: 16, state: 'available' },
    { day: 17, state: 'available' },
    { day: 18, state: 'available' },
    { day: 19, state: 'available' },
  ],
  [
    { day: 20, state: 'muted' },
    { day: 21, state: 'available' },
    { day: 22, state: 'available' },
    { day: 23, state: 'available' },
    { day: 24, state: 'available' },
    { day: 25, state: 'available' },
    { day: 26, state: 'available' },
  ],
  [
    { day: 27, state: 'muted' },
    { day: 28, state: 'available' },
    { day: 29, state: 'available' },
    { day: 30, state: 'available' },
    { day: 31, state: 'available' },
    { day: null },
    { day: null },
  ],
];

const TIME_SLOTS: readonly TimeSlot[] = [
  { time: '10:00', state: 'available' },
  { time: '10:30', state: 'available' },
  { time: '11:00', state: 'unavailable' },
  { time: '11:30', state: 'unavailable' },
  { time: '12:00', state: 'available' },
  { time: '12:30', state: 'available' },
  { time: '13:00', state: 'available' },
  { time: '13:30', state: 'available' },
  { time: '14:00', state: 'unavailable' },
  { time: '14:30', state: 'unavailable' },
  { time: '15:00', state: 'selected' },
  { time: '15:30', state: 'available' },
  { time: '16:00', state: 'available' },
  { time: '16:30', state: 'available' },
  { time: '17:00', state: 'unavailable' },
  { time: '17:30', state: 'available' },
  { time: '18:00', state: 'available' },
  { time: '18:30', state: 'available' },
  { time: '19:00', state: 'available' },
  { time: '19:30', state: 'available' },
];

export default function NewReservationPage() {
  return (
    <>
      <MobileHeader title="예약하기" />
      <div className="hidden md:block">
        <SiteHeader variant="member" activeHref="/designers" />
      </div>

      <main className="flex w-full flex-1 flex-col items-center p-4 pb-[88px] md:px-0 md:py-8 md:pb-8">
        <h1 className="sr-only">예약하기</h1>
        <div className="flex w-full max-w-[1200px] flex-col items-start gap-4 md:flex-row md:gap-7">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <ServiceSection services={SERVICES} selectedId="layered" />
            <DateSection monthLabel="2026년 12월" weeks={CALENDAR_WEEKS} />
            <TimeSection
              hoursNote={'영업시간 10:00 – 20:00  ·  마지막 예약 19:30 (영업 종료 30분 전)'}
              slots={TIME_SLOTS}
            />
            <NoteSection
              placeholder="디자이너에게 전달할 내용을 적어 주세요. (선택)"
              countLabel="0 / 200"
            />
          </div>
          <SummaryPanel
            designerName="김소연 디자이너"
            studio="어반헤어 스튜디오 · 역삼동"
            rows={[
              { label: '시술', value: '레이어드컷 · 60분' },
              { label: '일시', value: '12월 12일 (토) 15:00' },
              { label: '결제 금액', value: '60,000원', emphasize: true },
            ]}
            notice="예약 확인 후 취소 정책에 따라 취소할 수 있어요."
          />
        </div>
      </main>

      <BottomCta priceLabel="60,000원" />
    </>
  );
}
