'use client';

import { CancelReservationModal } from '@/components/reservation-list/cancel-reservation-modal';
import { ReservationEmptyState } from '@/components/reservation-list/empty-state';
import { FilterTabs, type FilterTab } from '@/components/reservation-list/filter-tabs';
import {
  ReservationCard,
  type ReservationCardData,
} from '@/components/reservation-list/reservation-card';
import { reservationErrorMessage } from '@/lib/reservation/error-message';
import {
  formatDateTimeLabel,
  formatDesignerName,
  formatPrice,
  formatServiceSummary,
  formatShop,
  reservationPrice,
  toDisplayStatus,
  type DisplayStatus,
} from '@/lib/reservation/format';
import { useMyReservations } from '@/lib/reservation/queries';
import type { Reservation } from '@/lib/reservation/schema';

type StatusFilter = 'all' | DisplayStatus;

const STATUS_FILTERS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'confirmed', label: '확정' },
  { id: 'completed', label: '완료' },
  { id: 'canceled', label: '취소' },
  { id: 'no_show', label: '노쇼' },
];

const isStatusFilter = (value: string | undefined): value is StatusFilter =>
  STATUS_FILTERS.some((filter) => filter.id === value);

type ListHrefParams = { status: StatusFilter; open?: string; cancel?: string };

/** 목록 화면 상태(필터·펼침·취소 모달)는 URL 쿼리로 둔다. */
const listHref = ({ status, open, cancel }: ListHrefParams): string => {
  const search = new URLSearchParams();
  if (status !== 'all') search.set('status', status);
  if (open) search.set('open', open);
  if (cancel) search.set('cancel', cancel);
  const query = search.toString();
  return query ? `/reservations?${query}` : '/reservations';
};

const toCardData = (
  reservation: Reservation,
  status: StatusFilter,
  openId: string | undefined,
): ReservationCardData => {
  const designerName = formatDesignerName(reservation.designer.nickname);
  const shop = formatShop(reservation.designer);
  const place = reservation.designer.workplaceName?.trim() || shop;
  const note = reservation.requestMessage?.trim();
  const expanded = openId === reservation.id;
  const displayStatus = toDisplayStatus(reservation.reservationStatus);

  return {
    id: reservation.id,
    datetimeLabel: formatDateTimeLabel(reservation.startAt),
    summary: `${place ? `${designerName} · ${place}` : designerName}  ·  ${formatServiceSummary(
      reservation.service,
    )}`,
    status: displayStatus,
    expanded,
    toggleHref: listHref({ status, open: expanded ? undefined : reservation.id }),
    // 취소 정책(기한·환불·MANUAL 요청) 표시는 보류. BE는 RESERVED면 즉시 취소한다.
    action:
      reservation.reservationStatus === 'RESERVED'
        ? { type: 'cancel', href: listHref({ status, open: openId, cancel: reservation.id }) }
        : displayStatus === 'completed'
          ? { type: 'review', href: `/reservations/${encodeURIComponent(reservation.id)}/review` }
          : undefined,
    details: [
      { label: '디자이너', value: designerName },
      ...(shop ? [{ label: '매장', value: shop }] : []),
      { label: '시술', value: formatServiceSummary(reservation.service) },
      { label: '결제 금액', value: formatPrice(reservationPrice(reservation)) },
      ...(note ? [{ label: '추가사항', value: note }] : []),
    ],
  };
};

type ReservationListProps = {
  status?: string;
  openId?: string;
  cancelId?: string;
};

export function ReservationList({ status: statusParam, openId, cancelId }: ReservationListProps) {
  const reservations = useMyReservations();
  const status: StatusFilter = isStatusFilter(statusParam) ? statusParam : 'all';

  if (reservations.isPending) {
    return (
      <p role="status" className="py-10 text-center text-sm text-muted">
        예약 내역을 불러오는 중이에요.
      </p>
    );
  }

  if (reservations.isError) {
    return (
      <p role="alert" className="py-10 text-center text-sm font-medium text-danger">
        {reservationErrorMessage(reservations.error, '예약 내역을 불러오지 못했어요.')}
      </p>
    );
  }

  const all = reservations.data;
  if (all.length === 0) {
    return (
      <div className="flex w-full justify-center py-6">
        <ReservationEmptyState />
      </div>
    );
  }

  const countOf = (filter: StatusFilter): number =>
    filter === 'all'
      ? all.length
      : all.filter((item) => toDisplayStatus(item.reservationStatus) === filter).length;

  const tabs: FilterTab[] = STATUS_FILTERS.map((filter) => ({
    id: filter.id,
    label: `${filter.label} ${String(countOf(filter.id))}`,
    href: listHref({ status: filter.id }),
    active: filter.id === status,
  }));

  const visible =
    status === 'all'
      ? all
      : all.filter((item) => toDisplayStatus(item.reservationStatus) === status);
  const canceling = all.find(
    (item) => item.id === cancelId && item.reservationStatus === 'RESERVED',
  );

  return (
    <>
      <FilterTabs tabs={tabs} />

      {visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">해당 상태의 예약이 없어요.</p>
      ) : (
        <ul className="flex w-full flex-col gap-4 md:gap-5">
          {visible.map((reservation) => (
            <li key={reservation.id} className="w-full">
              <ReservationCard reservation={toCardData(reservation, status, openId)} />
            </li>
          ))}
        </ul>
      )}

      {canceling ? (
        <CancelReservationModal
          reservation={canceling}
          closeHref={listHref({ status, open: openId })}
        />
      ) : null}
    </>
  );
}
