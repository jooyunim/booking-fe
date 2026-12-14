import { Icon } from '@/components/icon';
import { Modal, ModalTitle } from '@/components/modal';

export type ExceptionModalMode = 'create' | 'edit';
export type ExceptionType = 'closed' | 'hours';

type ExceptionModalProps = {
  mode?: ExceptionModalMode;
  exceptionType?: ExceptionType;
  dateLabel?: string;
  startTime?: string;
  endTime?: string;
  reason?: string;
};

const TYPE_OPTIONS = [
  { id: 'closed', label: '휴무' },
  { id: 'hours', label: '시간 변경' },
] as const satisfies ReadonlyArray<{ id: ExceptionType; label: string }>;

export function ExceptionModal({
  mode = 'edit',
  exceptionType = 'hours',
  dateLabel = '12월 31일 (목)',
  startTime = '10:00',
  endTime = '15:00',
  reason = '송년 행사',
}: ExceptionModalProps) {
  const isEdit = mode === 'edit';
  const showHours = exceptionType === 'hours';

  return (
    <Modal
      variant="auto"
      aria-labelledby="studio-exception-modal-title"
      className="gap-4 px-6 pb-8 pt-6 md:w-[480px] md:max-w-[480px] md:p-7"
    >
      <ModalTitle id="studio-exception-modal-title">
        {isEdit ? '예외일 수정' : '예외일 추가'}
      </ModalTitle>

      <div className="flex w-full flex-col gap-2 overflow-hidden">
        <label
          htmlFor="exception-date"
          className="text-sm font-medium leading-normal text-foreground"
        >
          날짜
        </label>
        <button
          id="exception-date"
          type="button"
          className="flex h-12 w-full items-center justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 text-left text-sm font-normal leading-normal text-foreground"
        >
          {dateLabel}
          <Icon src="/icons/calendar.svg" width={18} height={18} />
        </button>
      </div>

      <fieldset className="flex w-full flex-col gap-2 overflow-hidden border-0 p-0">
        <legend className="text-sm font-medium leading-normal text-foreground">유형</legend>
        <div
          role="radiogroup"
          aria-label="예외일 유형"
          className="flex w-full gap-2 overflow-hidden"
        >
          {TYPE_OPTIONS.map((option) => {
            const selected = option.id === exceptionType;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] border py-3 text-sm leading-normal ${
                  selected
                    ? 'border-accent bg-role-selected font-bold text-foreground'
                    : 'border-border-soft bg-surface font-normal text-foreground'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {showHours ? (
        <div className="flex w-full gap-2.5 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-hidden">
            <p className="text-sm font-medium leading-normal text-foreground">시작</p>
            <button
              type="button"
              className="flex h-10 w-full items-center justify-between overflow-hidden rounded-lg border border-border-soft bg-surface px-3 text-left text-sm font-normal leading-normal text-foreground"
            >
              {startTime}
              <Icon src="/icons/chevron-down.svg" width={14} height={14} />
            </button>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2 overflow-hidden">
            <p className="text-sm font-medium leading-normal text-foreground">종료</p>
            <button
              type="button"
              className="flex h-10 w-full items-center justify-between overflow-hidden rounded-lg border border-border-soft bg-surface px-3 text-left text-sm font-normal leading-normal text-foreground"
            >
              {endTime}
              <Icon src="/icons/chevron-down.svg" width={14} height={14} />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex w-full flex-col gap-2 overflow-hidden">
        <label
          htmlFor="exception-reason"
          className="text-sm font-medium leading-normal text-foreground"
        >
          사유 (선택)
        </label>
        <input
          id="exception-reason"
          name="reason"
          type="text"
          defaultValue={reason}
          placeholder="예) 개인 사정"
          className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint"
        />
      </div>

      <div className="flex w-full gap-2.5 overflow-hidden pt-1">
        {isEdit ? (
          <button
            type="button"
            className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] border border-danger-border bg-surface px-5 py-3.5 text-sm font-medium leading-normal text-danger"
          >
            삭제
          </button>
        ) : null}
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-[18px] py-3.5 text-sm font-medium leading-normal text-foreground"
        >
          취소
        </button>
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] bg-accent px-[18px] py-3.5 text-sm font-medium leading-normal text-white"
        >
          저장
        </button>
      </div>
    </Modal>
  );
}
