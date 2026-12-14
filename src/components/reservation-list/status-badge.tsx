export type ReservationStatus = 'confirmed' | 'completed' | 'canceled' | 'no_show';

const STATUS_LABEL: Record<ReservationStatus, string> = {
  confirmed: '확정',
  completed: '완료',
  canceled: '취소',
  no_show: '노쇼',
};

const STATUS_CLASS: Record<ReservationStatus, string> = {
  confirmed: 'bg-success-bg text-success',
  completed: 'bg-neutral-badge text-brand',
  canceled: 'bg-canceled-bg text-canceled-fg',
  no_show: 'bg-danger-bg text-danger',
};

type StatusBadgeProps = {
  status: ReservationStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`shrink-0 rounded-xl px-2.5 py-1 text-xs font-bold leading-normal ${STATUS_CLASS[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
