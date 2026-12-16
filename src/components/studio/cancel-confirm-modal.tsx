import {
  Modal,
  ModalActions,
  ModalButton,
  ModalDescription,
  ModalIcon,
  ModalSummary,
  ModalTitle,
} from '@/components/modal';

type CancelConfirmModalProps = {
  customerName?: string;
  serviceSummary?: string;
  datetimeLabel?: string;
};

export function CancelConfirmModal({
  customerName = '박지후',
  serviceSummary = '염색 · 90분',
  datetimeLabel = '12월 5일 (토) 10:00–11:00',
}: CancelConfirmModalProps) {
  return (
    <Modal
      variant="auto"
      aria-labelledby="studio-cancel-confirm-title"
      aria-describedby="studio-cancel-confirm-desc"
    >
      <ModalIcon name="x" tone="danger" />

      <ModalTitle id="studio-cancel-confirm-title">예약을 취소할까요?</ModalTitle>

      <ModalDescription id="studio-cancel-confirm-desc">
        고객에게 취소 알림이 전송돼요. 취소한 예약은 되돌릴 수 없어요.
      </ModalDescription>

      <ModalSummary
        rows={[
          { label: '고객', value: customerName },
          { label: '시술', value: serviceSummary },
          { label: '일시', value: datetimeLabel },
        ]}
      />

      <ModalActions>
        <ModalButton variant="secondary">돌아가기</ModalButton>
        <ModalButton variant="danger">예약 취소</ModalButton>
      </ModalActions>
    </Modal>
  );
}
