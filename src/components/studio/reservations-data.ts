import type { ReservationStatus } from '@/components/reservation-list/status-badge';

export type CalendarDay =
  | { type: 'empty' }
  | {
      type: 'day';
      day: number;
      selected?: boolean;
      off?: boolean;
      reservationDots?: 0 | 1 | 2 | 3;
    };

export type CancelRequestItem = {
  id: string;
  timeRange: string;
  customerName: string;
  serviceSummary: string;
  requestNote: string;
  expanded: boolean;
  selectedRefund?: 'full' | 'partial' | 'none';
};

export type StudioReservationAction =
  | { kind: 'cancel'; disabled?: boolean }
  | { kind: 'complete'; disabled?: boolean }
  | { kind: 'no_show'; disabled?: boolean }
  | { kind: 'change_to_no_show' }
  | { kind: 'change_to_complete' };

export type StudioReservationItem = {
  id: string;
  timeRange: string;
  customerName: string;
  serviceSummary: string;
  status: ReservationStatus;
  requestNote?: string;
  actions: readonly StudioReservationAction[];
};

export const CALENDAR_MONTH_LABEL = '2026년 12월';
export const WEEK_STRIP_LABEL = '11월 29일 – 12월 5일';
export const SELECTED_DAY_LABEL = '12월 5일 (토)';
export const SELECTED_DAY_META = '오늘 · 4건';
export const EMPTY_DAY_LABEL = '12월 8일 (화)';
export const EMPTY_DAY_META = '0건';
export const EMPTY_MOBILE_DAY_LABEL = '12월 3일 (목)';

export type WeekStripDay = {
  weekday: string;
  day: number;
  sunday?: boolean;
  muted?: boolean;
  selected?: boolean;
  reservationDots?: 0 | 1 | 2 | 3;
};

export const WEEK_STRIP_DAYS: readonly WeekStripDay[] = [
  { weekday: '일', day: 29, sunday: true, muted: true },
  { weekday: '월', day: 30, muted: true },
  { weekday: '화', day: 1, reservationDots: 2 },
  { weekday: '수', day: 2, reservationDots: 3 },
  { weekday: '목', day: 3, reservationDots: 1 },
  { weekday: '금', day: 4, reservationDots: 3 },
  { weekday: '토', day: 5, selected: true, reservationDots: 3 },
];

export const EMPTY_WEEK_STRIP_DAYS: readonly WeekStripDay[] = [
  { weekday: '일', day: 29, sunday: true, muted: true },
  { weekday: '월', day: 30, muted: true },
  { weekday: '화', day: 1, reservationDots: 2 },
  { weekday: '수', day: 2, reservationDots: 3 },
  { weekday: '목', day: 3, selected: true, reservationDots: 1 },
  { weekday: '금', day: 4, reservationDots: 3 },
  { weekday: '토', day: 5, reservationDots: 3 },
];

const CALENDAR_WEEKS_BASE: readonly (readonly CalendarDay[])[] = [
  [
    { type: 'empty' },
    { type: 'empty' },
    { type: 'day', day: 1, reservationDots: 2 },
    { type: 'day', day: 2, reservationDots: 3 },
    { type: 'day', day: 3, reservationDots: 1 },
    { type: 'day', day: 4, reservationDots: 3 },
    { type: 'day', day: 5, reservationDots: 3 },
  ],
  [
    { type: 'day', day: 6, off: true },
    { type: 'day', day: 7, reservationDots: 2 },
    { type: 'day', day: 8, reservationDots: 0 },
    { type: 'day', day: 9, reservationDots: 1 },
    { type: 'day', day: 10, reservationDots: 3 },
    { type: 'day', day: 11, reservationDots: 3 },
    { type: 'day', day: 12, reservationDots: 3 },
  ],
  [
    { type: 'day', day: 13, off: true },
    { type: 'day', day: 14, reservationDots: 2 },
    { type: 'day', day: 15, reservationDots: 3 },
    { type: 'day', day: 16, reservationDots: 2 },
    { type: 'day', day: 17, reservationDots: 2 },
    { type: 'day', day: 18, reservationDots: 3 },
    { type: 'day', day: 19, reservationDots: 3 },
  ],
  [
    { type: 'day', day: 20, off: true },
    { type: 'day', day: 21, reservationDots: 3 },
    { type: 'day', day: 22, reservationDots: 3 },
    { type: 'day', day: 23, reservationDots: 2 },
    { type: 'day', day: 24, off: true },
    { type: 'day', day: 25, reservationDots: 0 },
    { type: 'day', day: 26, reservationDots: 3 },
  ],
  [
    { type: 'day', day: 27, off: true },
    { type: 'day', day: 28, reservationDots: 2 },
    { type: 'day', day: 29, reservationDots: 3 },
    { type: 'day', day: 30, reservationDots: 2 },
    { type: 'day', day: 31, reservationDots: 0 },
    { type: 'empty' },
    { type: 'empty' },
  ],
];

export function getCalendarWeeks(selectedDay: number): readonly (readonly CalendarDay[])[] {
  return CALENDAR_WEEKS_BASE.map((week) =>
    week.map((day) => {
      if (day.type !== 'day') return day;
      return { ...day, selected: day.day === selectedDay };
    }),
  );
}

export const CANCEL_REQUESTS: readonly CancelRequestItem[] = [
  {
    id: 'cancel-1',
    timeRange: '14:00–15:00',
    customerName: '김민',
    serviceSummary: '레이어드컷 · 60분',
    requestNote: '일정 변경으로 취소 부탁드려요',
    expanded: true,
    selectedRefund: 'full',
  },
  {
    id: 'cancel-2',
    timeRange: '16:30–17:00',
    customerName: '이서연',
    serviceSummary: '커트 · 30분',
    requestNote: '당일 취소 요청',
    expanded: false,
  },
];

export const TODAY_RESERVATIONS: readonly StudioReservationItem[] = [
  {
    id: 'res-1',
    timeRange: '10:00–11:00',
    customerName: '박지후',
    serviceSummary: '염색 · 90분',
    status: 'confirmed',
    requestNote: '뿌리 염색 위주로 부탁드려요',
    actions: [{ kind: 'cancel' }, { kind: 'complete' }, { kind: 'no_show' }],
  },
  {
    id: 'res-2',
    timeRange: '11:30–12:00',
    customerName: '최유진',
    serviceSummary: '커트 · 30분',
    status: 'completed',
    actions: [{ kind: 'cancel', disabled: true }, { kind: 'change_to_no_show' }],
  },
  {
    id: 'res-3',
    timeRange: '13:00–15:00',
    customerName: '한도윤',
    serviceSummary: '펌 · 120분',
    status: 'no_show',
    requestNote: '너무 짧지 않게 해주세요',
    actions: [{ kind: 'cancel', disabled: true }, { kind: 'change_to_complete' }],
  },
  {
    id: 'res-4',
    timeRange: '15:30–16:00',
    customerName: '정하늘',
    serviceSummary: '커트 · 30분',
    status: 'canceled',
    actions: [
      { kind: 'cancel', disabled: true },
      { kind: 'complete', disabled: true },
      { kind: 'no_show', disabled: true },
    ],
  },
];
