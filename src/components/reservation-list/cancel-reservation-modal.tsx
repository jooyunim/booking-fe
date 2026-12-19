'use client';

import { useRouter } from 'next/navigation';
import {
  Modal,
  ModalActions,
  ModalButton,
  ModalDescription,
  ModalIcon,
  ModalSummary,
  ModalTitle,
} from '@/components/modal';
import { reservationErrorMessage } from '@/lib/reservation/error-message';
import {
  formatDateTimeLabel,
  formatDesignerName,
  formatServiceSummary,
} from '@/lib/reservation/format';
import { useCancelReservation } from '@/lib/reservation/queries';
import type { Reservation } from '@/lib/reservation/schema';

type CancelReservationModalProps = {
  reservation: Reservation;
  /** 모달을 닫을 때(취소 완료 포함) 돌아갈 주소 */
  closeHref: string;
};

export function CancelReservationModal({ reservation, closeHref }: CancelReservationModalProps) {
  const router = useRouter();
  const cancelReservation = useCancelReservation();
  const close = () => router.replace(closeHref, { scroll: false });

  const confirm = () => {
    cancelReservation.mutate(reservation.id, { onSuccess: close });
  };

  return (
    <Modal
      variant="auto"
      onOverlayClick={cancelReservation.isPending ? undefined : close}
      aria-labelledby="reservation-cancel-title"
      aria-describedby="reservation-cancel-desc"
    >
      <ModalIcon name="x" tone="danger" />

      <ModalTitle id="reservation-cancel-title">예약을 취소할까요?</ModalTitle>

      <ModalDescription id="reservation-cancel-desc">
        디자이너에게 취소 알림이 전송돼요. 취소한 예약은 되돌릴 수 없어요.
      </ModalDescription>

      <ModalSummary
        rows={[
          { label: '디자이너', value: formatDesignerName(reservation.designer.nickname) },
          { label: '시술', value: formatServiceSummary(reservation.service) },
          { label: '일시', value: formatDateTimeLabel(reservation.startAt) },
        ]}
      />

      {cancelReservation.isError ? (
        <p role="alert" className="w-full text-sm font-medium text-danger">
          {reservationErrorMessage(cancelReservation.error, '예약을 취소하지 못했어요.')}
        </p>
      ) : null}

      <ModalActions>
        <ModalButton variant="secondary" onClick={close} disabled={cancelReservation.isPending}>
          돌아가기
        </ModalButton>
        <ModalButton variant="danger" onClick={confirm} disabled={cancelReservation.isPending}>
          {cancelReservation.isPending ? '취소 중…' : '예약 취소'}
        </ModalButton>
      </ModalActions>
    </Modal>
  );
}
