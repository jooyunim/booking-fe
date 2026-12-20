'use client';

import { useRouter } from 'next/navigation';
import {
  Modal,
  ModalActions,
  ModalButton,
  ModalDescription,
  ModalIcon,
  ModalTitle,
} from '@/components/modal';
import { isApiError } from '@/lib/api/client';
import type { DesignerStatus } from '@/lib/designer/schema';
import { useUpdateDesignerStatus } from '@/lib/designer/use-update-designer-status';
import { useDesignerReservations } from '@/lib/reservation/queries';
import type { Reservation } from '@/lib/reservation/schema';

// BE `code` → 화면 문구 (`be/docs/API_SPEC.md` `PATCH /designers/:id/status`)
const STATUS_ERROR_MESSAGES: Record<string, string> = {
  UNAUTHORIZED: '로그인이 필요해요.',
  FORBIDDEN: '본인 프로필만 바꿀 수 있어요.',
  DESIGNER_NOT_FOUND: '디자이너 프로필을 찾을 수 없어요.',
  VALIDATION_FAILED: '요청을 처리할 수 없어요. 페이지를 새로고침해 주세요.',
};

const statusErrorMessage = (error: unknown): string =>
  (isApiError(error) ? STATUS_ERROR_MESSAGES[error.code] : undefined) ??
  '활동 상태를 바꾸지 못했어요. 잠시 후 다시 시도해 주세요.';

/** 활동 중지 시 취소될 예약: 시작 전 `RESERVED` (OD-15, BE와 같은 기준) */
const countUpcomingReserved = (reservations: readonly Reservation[], now: Date): number =>
  reservations.filter(
    (reservation) =>
      reservation.reservationStatus === 'RESERVED' &&
      new Date(reservation.startAt).getTime() > now.getTime(),
  ).length;

type ActivityStatusModalProps = {
  designerId: string;
  currentStatus: DesignerStatus;
  /** 모달을 닫을 때 돌아갈 주소 */
  closeHref: string;
};

export function ActivityStatusModal({
  designerId,
  currentStatus,
  closeHref,
}: ActivityStatusModalProps) {
  const router = useRouter();
  const updateStatus = useUpdateDesignerStatus(designerId);
  const reservations = useDesignerReservations(designerId);
  const close = () => router.replace(closeHref, { scroll: false });

  // 완료 후 `router.refresh()`로 현재 상태가 바뀌어도, 결과 화면은 보낸 요청 기준으로 그린다.
  const nextStatus: DesignerStatus =
    updateStatus.variables ?? (currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE');
  const pausing = nextStatus === 'INACTIVE';
  const busy = updateStatus.isPending;

  if (updateStatus.isSuccess) {
    const canceled = updateStatus.data.canceledReservationCount;
    return (
      <Modal
        variant="auto"
        onOverlayClick={close}
        aria-labelledby="studio-activity-done-title"
        aria-describedby="studio-activity-done-desc"
      >
        <ModalIcon name="check" tone="brand" />
        <ModalTitle id="studio-activity-done-title">
          {pausing ? '활동을 중지했어요' : '활동을 다시 시작했어요'}
        </ModalTitle>
        <ModalDescription id="studio-activity-done-desc">
          {pausing
            ? canceled > 0
              ? `예약 ${canceled}건을 취소하고 고객에게 알렸어요.`
              : '취소된 예약은 없어요.'
            : '고객에게 프로필이 다시 보이고 새 예약을 받아요.'}
        </ModalDescription>
        <ModalActions>
          <ModalButton variant="brand" onClick={close}>
            확인
          </ModalButton>
        </ModalActions>
      </Modal>
    );
  }

  const confirm = () => {
    updateStatus.mutate(nextStatus, { onSuccess: () => router.refresh() });
  };

  // 활동 중지는 취소될 예약 건수를 확인한 뒤에만 진행한다 (OD-15).
  const upcomingCount = reservations.data
    ? countUpcomingReserved(reservations.data, new Date())
    : null;
  const countUnavailable = pausing && upcomingCount === null;

  return (
    <Modal
      variant="auto"
      onOverlayClick={busy ? undefined : close}
      aria-labelledby="studio-activity-confirm-title"
      aria-describedby="studio-activity-confirm-desc"
    >
      <ModalIcon name={pausing ? 'ban' : 'check'} tone={pausing ? 'danger' : 'brand'} />

      <ModalTitle id="studio-activity-confirm-title">
        {pausing ? '활동을 중지할까요?' : '활동을 다시 시작할까요?'}
      </ModalTitle>

      <ModalDescription id="studio-activity-confirm-desc">
        {pausing
          ? '고객에게 프로필이 보이지 않고 새 예약을 받지 않아요. 다시 시작해도 취소된 예약은 복구되지 않아요.'
          : '고객에게 프로필이 다시 보이고 새 예약을 받아요. 활동 중지로 취소된 예약은 복구되지 않아요.'}
      </ModalDescription>

      {pausing ? (
        reservations.isPending ? (
          <p role="status" className="w-full text-sm text-muted">
            취소될 예약을 확인하는 중…
          </p>
        ) : upcomingCount === null ? (
          <div role="alert" className="flex w-full items-center justify-between gap-2">
            <p className="text-sm font-medium text-danger">취소될 예약을 확인하지 못했어요.</p>
            <button
              type="button"
              className="shrink-0 text-sm font-medium text-brand underline"
              onClick={() => void reservations.refetch()}
            >
              다시 시도
            </button>
          </div>
        ) : (
          <p className="w-full text-sm font-medium text-foreground">
            {upcomingCount > 0
              ? `시작 전 예약 ${upcomingCount}건이 취소되고, 고객에게 취소 알림이 가요.`
              : '취소될 예약은 없어요.'}
          </p>
        )
      ) : null}

      {updateStatus.isError ? (
        <p role="alert" className="w-full text-sm font-medium text-danger">
          {statusErrorMessage(updateStatus.error)}
        </p>
      ) : null}

      <ModalActions>
        <ModalButton variant="secondary" onClick={close} disabled={busy}>
          돌아가기
        </ModalButton>
        <ModalButton
          variant={pausing ? 'danger' : 'brand'}
          onClick={confirm}
          disabled={busy || countUnavailable}
        >
          {busy ? '바꾸는 중…' : pausing ? '활동 중지' : '다시 시작'}
        </ModalButton>
      </ModalActions>
    </Modal>
  );
}
