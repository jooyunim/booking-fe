import { kstTimeOf, kstYmdOf, parseYmd, weekdayLabelOfYmd, type Ymd } from '@/lib/reservation/kst';
import type { Reservation, ReservationStatus } from '@/lib/reservation/schema';

/** 목록·배지 표시 상태 (`components/reservation-list/status-badge`) */
type DisplayStatus = 'confirmed' | 'completed' | 'canceled' | 'no_show';

// PENDING·REJECTED는 결제 도입 전에는 나오지 않는다. 나오더라도 가장 가까운 표시로 보여 준다.
const DISPLAY_STATUS: Record<ReservationStatus, DisplayStatus> = {
  PENDING: 'confirmed',
  RESERVED: 'confirmed',
  COMPLETED: 'completed',
  NO_SHOW: 'no_show',
  CANCELED: 'canceled',
  REJECTED: 'canceled',
};

const toDisplayStatus = (status: ReservationStatus): DisplayStatus => DISPLAY_STATUS[status];

/** `12월 12일 (토)` */
const formatYmdLabel = (ymd: Ymd): string => {
  const { month, day } = parseYmd(ymd);
  return `${String(month)}월 ${String(day)}일 (${weekdayLabelOfYmd(ymd)})`;
};

/** `12월 12일 (토) 15:00` */
const formatDateTimeLabel = (iso: string): string =>
  `${formatYmdLabel(kstYmdOf(iso))} ${kstTimeOf(iso)}`;

/** `10:00–11:00` */
const formatTimeRange = (startAt: string, endAt: string): string =>
  `${kstTimeOf(startAt)}–${kstTimeOf(endAt)}`;

const formatPrice = (price: number): string => `${price.toLocaleString('ko-KR')}원`;

/** `레이어드컷 · 60분` */
const formatServiceSummary = (service: { name: string; durationMinutes: number }): string =>
  `${service.name} · ${String(service.durationMinutes)}분`;

/** `어반헤어 스튜디오 · 서울특별시 강남구` (없는 값은 빼고, 모두 없으면 null) */
const formatShop = (designer: Reservation['designer']): string | null => {
  const place = designer.workplaceName?.trim();
  const area = [designer.regionSido, designer.regionSigungu].filter(Boolean).join(' ');
  const parts = [place, area || designer.address?.trim()].filter(
    (part): part is string => typeof part === 'string' && part.length > 0,
  );
  return parts.length > 0 ? parts.join(' · ') : null;
};

const formatDesignerName = (nickname: string): string => `${nickname} 디자이너`;

/** 예약 당시 가격. 없으면 현재 시술 가격 */
const reservationPrice = (reservation: Reservation): number =>
  reservation.priceSnapshot ?? reservation.service.price;

export {
  toDisplayStatus,
  formatYmdLabel,
  formatDateTimeLabel,
  formatTimeRange,
  formatPrice,
  formatServiceSummary,
  formatShop,
  formatDesignerName,
  reservationPrice,
};
export type { DisplayStatus };
