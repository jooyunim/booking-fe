'use client';

import {
  ConfirmationCard,
  type ConfirmationRow,
} from '@/components/reservation-confirmed/confirmation-card';
import { reservationErrorMessage } from '@/lib/reservation/error-message';
import {
  formatDesignerName,
  formatServiceSummary,
  formatShop,
  formatYmdLabel,
} from '@/lib/reservation/format';
import { kstTimeOf, kstYmdOf } from '@/lib/reservation/kst';
import { useReservation } from '@/lib/reservation/queries';
import type { Reservation } from '@/lib/reservation/schema';

type ReservationConfirmedProps = {
  reservationId: string;
};

const toRows = (reservation: Reservation): ConfirmationRow[] => {
  const shop = formatShop(reservation.designer);
  const note = reservation.requestMessage?.trim();
  return [
    { label: '디자이너', value: formatDesignerName(reservation.designer.nickname) },
    ...(shop ? [{ label: '매장', value: shop }] : []),
    { label: '시술', value: formatServiceSummary(reservation.service) },
    { label: '날짜', value: formatYmdLabel(kstYmdOf(reservation.startAt)) },
    { label: '시간', value: kstTimeOf(reservation.startAt) },
    ...(note ? [{ label: '추가사항', value: note }] : []),
  ];
};

export function ReservationConfirmed({ reservationId }: ReservationConfirmedProps) {
  const reservation = useReservation(reservationId);

  if (reservation.isPending) {
    return (
      <p role="status" className="py-16 text-sm text-muted">
        예약 내용을 불러오는 중이에요.
      </p>
    );
  }

  if (reservation.isError) {
    return (
      <p role="alert" className="py-16 text-sm font-medium text-danger">
        {reservationErrorMessage(reservation.error, '예약 내용을 불러오지 못했어요.')}
      </p>
    );
  }

  return (
    <ConfirmationCard
      title="예약이 완료됐어요"
      description="예약 내용을 확인해 주세요. 알림으로도 알려드려요."
      rows={toRows(reservation.data)}
      primaryLabel="예약 내역 보기"
      primaryHref="/reservations"
      secondaryLabel="홈으로"
      secondaryHref="/designers"
    />
  );
}
