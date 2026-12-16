import type { Metadata } from 'next';
import { CancelConfirmModal } from '@/components/studio/cancel-confirm-modal';
import {
  ReservationsPanel,
  type ReservationsMobileView,
} from '@/components/studio/reservations-panel';
import { StudioShell } from '@/components/studio/shell';

type StudioReservationsPageProps = {
  searchParams: Promise<{ empty?: string; cancel?: string; view?: string }>;
};

function resolveMobileView(value: string | undefined): ReservationsMobileView {
  return value === 'month' ? 'month' : 'week';
}

export const metadata: Metadata = {
  title: '예약 관리',
  description: '오늘 예약을 확인하고 상태를 관리하세요.',
};

export default async function StudioReservationsPage({
  searchParams,
}: StudioReservationsPageProps) {
  const params = await searchParams;
  const empty = params.empty === '1';
  const showCancelConfirm = params.cancel === '1';
  const mobileView = resolveMobileView(params.view);

  return (
    <>
      <StudioShell active="reservations" mobileTab="reservations">
        <ReservationsPanel empty={empty} mobileView={mobileView} />
      </StudioShell>

      {showCancelConfirm ? <CancelConfirmModal /> : null}
    </>
  );
}
