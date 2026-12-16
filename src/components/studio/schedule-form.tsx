import { Fragment } from 'react';
import { Icon } from '@/components/icon';
import { Modal, ModalActions, ModalButton } from '@/components/modal';

type Weekday = '월' | '화' | '수' | '목' | '금' | '토' | '일';

type WeeklyDay =
  | {
      day: Weekday;
      open: true;
      start: string;
      end: string;
    }
  | {
      day: Weekday;
      open: false;
    };

type ExceptionItem = {
  id: string;
  dateLabel: string;
  detail: string;
};

export type CancelPolicyId = 'ALWAYS' | 'BEFORE_DAYS' | 'NO_REFUND' | 'MANUAL';

type CancelPolicyOption = {
  id: CancelPolicyId;
  title: string;
  description: string;
};

const WEEKLY_DAYS: readonly WeeklyDay[] = [
  { day: '월', open: true, start: '10:00', end: '20:00' },
  { day: '화', open: true, start: '10:00', end: '20:00' },
  { day: '수', open: true, start: '10:00', end: '20:00' },
  { day: '목', open: true, start: '10:00', end: '20:00' },
  { day: '금', open: true, start: '10:00', end: '20:00' },
  { day: '토', open: true, start: '10:00', end: '18:00' },
  { day: '일', open: false },
] as const;

const EXCEPTIONS: readonly ExceptionItem[] = [
  {
    id: 'dec-24',
    dateLabel: '12월 24일 (목)',
    detail: '휴무  ·  연말 휴가',
  },
  {
    id: 'dec-31',
    dateLabel: '12월 31일 (목)',
    detail: '단축 영업 10:00 – 15:00  ·  송년 행사',
  },
] as const;

const CANCEL_POLICIES: readonly CancelPolicyOption[] = [
  {
    id: 'ALWAYS',
    title: '언제든 취소할 수 있어요',
    description: '고객이 언제든 취소하면 전액 환불돼요.',
  },
  {
    id: 'BEFORE_DAYS',
    title: '기한 내에만 취소할 수 있어요',
    description: '예약일 N일 전까지만 취소할 수 있고, 전액 환불돼요.',
  },
  {
    id: 'NO_REFUND',
    title: '취소는 가능하지만 환불하지 않아요',
    description: '취소 시 환불이 없다는 안내가 함께 표시돼요.',
  },
  {
    id: 'MANUAL',
    title: '디자이너가 확인 후 처리해요',
    description: '고객은 취소를 요청하고, 디자이너가 승인·거절해요.',
  },
] as const;

const CANCEL_BEFORE_DAYS_LABEL = '예약 3일 전까지';
const MANUAL_NOTICE_DEFAULT = '취소를 원하시면 요청해 주세요. 확인 후 환불 여부를 알려드릴게요.';
const MANUAL_NOTICE_COUNT = '34 / 200';

function buildTimeOptions(): readonly string[] {
  const times: string[] = [];
  for (let hour = 8; hour <= 22; hour += 1) {
    for (const minute of [0, 30] as const) {
      if (hour === 8 && minute === 0) continue;
      if (hour === 22 && minute === 30) continue;
      times.push(`${String(hour).padStart(2, '0')}:${minute === 0 ? '00' : '30'}`);
    }
  }
  return times;
}

const TIME_OPTIONS = buildTimeOptions();

type ScheduleFormProps = {
  selectedPolicy?: CancelPolicyId;
  /** 월요일 시작 시간 선택 UI 열린 상태 (PC 드롭다운 / 모바일 시트) */
  timeOpen?: boolean;
};

type TimeSelectProps = {
  value: string;
  open?: boolean;
  sheetTitle?: string;
  sheetDescription?: string;
};

function TimeOptionList({ selected, size }: { selected: string; size: 'desktop' | 'mobile' }) {
  const textClass = size === 'mobile' ? 'text-base' : 'text-sm';
  const paddingClass = size === 'mobile' ? 'px-3 py-[13px]' : 'px-3 py-[9px]';

  return (
    <ul className="flex w-full flex-col gap-0.5" role="listbox">
      {TIME_OPTIONS.map((time) => {
        const isSelected = time === selected;

        return (
          <li key={time} className="w-full shrink-0">
            <div
              role="option"
              aria-selected={isSelected}
              className={`flex w-full items-center justify-between rounded-lg ${paddingClass} ${
                isSelected ? 'bg-role-selected' : 'bg-transparent'
              }`}
            >
              <span
                className={`leading-normal ${textClass} ${
                  isSelected ? 'font-bold text-foreground' : 'font-normal text-muted'
                }`}
              >
                {time}
              </span>
              {isSelected ? (
                <Icon
                  src="/icons/check-accent.svg"
                  width={size === 'mobile' ? 18 : 16}
                  height={size === 'mobile' ? 18 : 16}
                />
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function TimeSelect({
  value,
  open = false,
  sheetTitle = '시작 시간',
  sheetDescription = '월요일 · 30분 단위로 선택해요',
}: TimeSelectProps) {
  const triggerClass = `flex h-10 w-24 shrink-0 items-center justify-between overflow-hidden rounded-lg bg-surface px-3 text-left text-sm font-normal leading-normal text-foreground md:w-[120px] ${
    open ? 'border-[1.5px] border-accent' : 'border border-border-soft'
  }`;

  return (
    <>
      <details className="relative hidden md:block" open={open || undefined}>
        <summary
          className={`${triggerClass} cursor-pointer list-none marker:content-none [&::-webkit-details-marker]:hidden`}
        >
          {value}
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </summary>
        <div className="absolute left-0 top-[calc(100%+6px)] z-30 flex w-[120px] flex-col overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.12)]">
          <div className="max-h-[257px] overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]">
            <TimeOptionList selected={value} size="desktop" />
          </div>
        </div>
      </details>

      <button type="button" className={`${triggerClass} md:hidden`}>
        {value}
        <Icon src="/icons/chevron-down.svg" width={14} height={14} />
      </button>

      {open ? (
        <div className="md:hidden">
          <Modal
            variant="sheet"
            aria-labelledby="studio-schedule-time-title"
            aria-describedby="studio-schedule-time-desc"
            className="gap-3 px-5 pb-7 pt-5"
          >
            <div className="flex w-full shrink-0 flex-col gap-0.5">
              <h2
                id="studio-schedule-time-title"
                className="text-lg font-bold leading-normal text-foreground"
              >
                {sheetTitle}
              </h2>
              <p
                id="studio-schedule-time-desc"
                className="text-[13px] font-normal leading-normal text-muted"
              >
                {sheetDescription}
              </p>
            </div>

            <div className="max-h-[min(327px,45dvh)] w-full shrink overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch]">
              <TimeOptionList selected={value} size="mobile" />
            </div>

            <ModalActions>
              <ModalButton variant="secondary" className="rounded-xl py-3.5">
                취소
              </ModalButton>
              <ModalButton variant="brand" className="rounded-xl py-3.5">
                확인
              </ModalButton>
            </ModalActions>
          </Modal>
        </div>
      ) : null}
    </>
  );
}

export function ScheduleForm({
  selectedPolicy = 'BEFORE_DAYS',
  timeOpen = false,
}: ScheduleFormProps) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 md:gap-5">
      <section
        aria-labelledby="studio-schedule-weekly-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h1
            id="studio-schedule-weekly-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            주간 영업 설정
          </h1>
          <p className="text-[13px] font-normal leading-normal text-muted">
            요일별 영업 시간을 설정해요.
          </p>
        </div>

        <ul className="flex w-full flex-col gap-4 overflow-hidden">
          {WEEKLY_DAYS.map((row) => (
            <li
              key={row.day}
              className="flex w-full items-center gap-2.5 overflow-hidden py-0.5 md:gap-5"
            >
              <span
                className={`w-5 shrink-0 text-[15px] font-bold leading-normal md:w-7 ${
                  row.open ? 'text-foreground' : 'text-neutral-badge-fg'
                }`}
              >
                {row.day}
              </span>
              <Icon
                src={row.open ? '/icons/toggle-on.svg' : '/icons/toggle.svg'}
                width={44}
                height={24}
                alt={row.open ? '영업' : '휴무'}
              />
              {row.open ? (
                <>
                  <TimeSelect value={row.start} open={timeOpen && row.day === '월'} />
                  <span className="shrink-0 text-sm font-normal leading-normal text-muted">~</span>
                  <TimeSelect value={row.end} />
                </>
              ) : (
                <span className="overflow-hidden rounded-[10px] bg-chip px-3 py-2 text-[13px] font-medium leading-normal text-muted">
                  휴무
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="studio-schedule-exceptions-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full items-start justify-between gap-3 overflow-hidden">
          <div className="flex min-w-0 flex-1 flex-col gap-[3px] overflow-hidden">
            <h2
              id="studio-schedule-exceptions-heading"
              className="text-lg font-bold leading-normal text-foreground"
            >
              휴무 · 예외일
            </h2>
            <p className="text-[13px] font-normal leading-normal text-muted">
              정기 휴무 외 별도 일정을 추가해요.
            </p>
          </div>
          <button
            type="button"
            className="flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 py-2.5 text-[13px] font-medium leading-normal text-foreground"
          >
            <Icon src="/icons/plus.svg" width={16} height={16} />
            추가
          </button>
        </div>

        <div className="flex w-full flex-col overflow-hidden">
          {EXCEPTIONS.map((item) => (
            <Fragment key={item.id}>
              <div aria-hidden className="h-px w-full bg-border" />
              <div className="flex w-full flex-col gap-2.5 overflow-hidden py-4 md:flex-row md:items-center md:gap-4">
                <div className="flex min-w-0 flex-1 flex-col gap-[3px] overflow-hidden">
                  <p className="text-[15px] font-bold leading-normal text-foreground">
                    {item.dateLabel}
                  </p>
                  <p className="text-[13px] font-normal leading-normal text-muted whitespace-pre-wrap">
                    {item.detail}
                  </p>
                </div>
                <div className="flex shrink-0 items-start gap-2 overflow-hidden">
                  <button
                    type="button"
                    className="overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 py-2 text-[13px] font-medium leading-normal text-foreground"
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    className="overflow-hidden rounded-[10px] border border-danger-border bg-surface px-3.5 py-2 text-[13px] font-medium leading-normal text-danger"
                  >
                    삭제
                  </button>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="studio-schedule-cancel-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h2
            id="studio-schedule-cancel-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            취소 정책
          </h2>
          <p className="text-[13px] font-normal leading-normal text-muted">
            고객이 예약을 취소할 때 적용돼요.
          </p>
        </div>

        <ul role="radiogroup" aria-label="취소 정책" className="flex w-full flex-col gap-4">
          {CANCEL_POLICIES.map((policy) => {
            const selected = policy.id === selectedPolicy;

            return (
              <li key={policy.id} className="w-full">
                <div
                  role="radio"
                  aria-checked={selected}
                  className={`flex w-full flex-col overflow-hidden rounded-xl border p-4 ${
                    selected
                      ? 'gap-3 border-accent bg-role-selected'
                      : 'border-border-soft bg-surface'
                  }`}
                >
                  <div className="flex w-full items-start gap-3 overflow-hidden">
                    <span
                      aria-hidden
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border ${
                        selected ? 'border-accent bg-accent' : 'border-border-soft bg-surface'
                      }`}
                    >
                      {selected ? (
                        <Icon src="/icons/check-white.svg" width={12} height={12} />
                      ) : null}
                    </span>

                    <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden">
                      <div className="flex flex-wrap items-center gap-2 overflow-hidden">
                        <p className="text-[15px] font-bold leading-normal text-foreground">
                          {policy.title}
                        </p>
                        <span
                          className={`overflow-hidden rounded-md px-2 py-0.5 text-[10px] font-medium leading-normal text-muted ${
                            selected ? 'bg-surface' : 'bg-chip'
                          }`}
                        >
                          {policy.id}
                        </span>
                      </div>
                      <p className="text-[13px] font-normal leading-normal text-muted">
                        {policy.description}
                      </p>
                    </div>
                  </div>

                  {selected && policy.id === 'BEFORE_DAYS' ? (
                    <div className="flex w-full flex-col gap-2 overflow-hidden">
                      <p className="text-sm font-medium leading-normal text-foreground">
                        취소 가능 기한
                      </p>
                      <button
                        type="button"
                        className="flex h-12 w-full items-center justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 text-left text-sm font-normal leading-normal text-foreground"
                      >
                        {CANCEL_BEFORE_DAYS_LABEL}
                        <Icon src="/icons/chevron-down-16.svg" width={16} height={16} />
                      </button>
                      <p className="text-xs font-normal leading-normal text-muted">
                        예약일 기준 며칠 전까지 취소할 수 있는지 선택해요. (1일 ~ 14일)
                      </p>
                    </div>
                  ) : null}

                  {selected && policy.id === 'MANUAL' ? (
                    <div className="flex w-full flex-col gap-2 overflow-hidden">
                      <label
                        htmlFor="cancel-notice"
                        className="text-sm font-medium leading-normal text-foreground"
                      >
                        취소 안내 문구
                      </label>
                      <textarea
                        id="cancel-notice"
                        name="cancelNotice"
                        maxLength={200}
                        rows={3}
                        defaultValue={MANUAL_NOTICE_DEFAULT}
                        className="h-24 w-full resize-none rounded-[10px] border border-border-soft bg-surface p-3.5 text-sm font-normal leading-normal text-foreground outline-none"
                      />
                      <p className="w-full text-right text-xs font-normal leading-normal text-hint">
                        {MANUAL_NOTICE_COUNT}
                      </p>
                      <p className="text-xs font-normal leading-normal text-muted">
                        고객이 취소를 요청할 때 모달에 표시돼요.
                      </p>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="flex w-full items-start md:justify-end">
        <button
          type="button"
          className="flex w-full items-center justify-center overflow-hidden rounded-[10px] bg-accent px-5 py-3.5 text-sm font-medium leading-normal text-white md:w-auto md:px-[52px]"
        >
          저장
        </button>
      </div>
    </div>
  );
}
