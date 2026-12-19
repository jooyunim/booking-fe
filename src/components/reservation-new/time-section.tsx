import { Icon } from '@/components/icon';
import { StepHeading } from './step-heading';

export type TimeSlot = {
  time: string;
  /** ISO 시작 시각 (선택 값) */
  startAt: string;
  state: 'available' | 'selected' | 'unavailable';
};

type TimeSectionProps = {
  hoursNote: string | null;
  slots: readonly TimeSlot[];
  /** 슬롯 대신 보여 줄 안내 (선택 전·불러오는 중·오류·빈 목록) */
  message: string | null;
  onSelect: (startAt: string) => void;
};

export function TimeSection({ hoursNote, slots, message, onSelect }: TimeSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-3"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-3">
        <StepHeading step={3} title="시간 선택" hint="30분 단위" />
      </div>

      {hoursNote ? (
        <p className="flex w-full items-center gap-2 overflow-hidden rounded-[10px] bg-summary px-3.5 py-2.5 text-[13px] font-normal leading-normal text-muted">
          <Icon src="/icons/info-16.svg" width={16} height={16} className="shrink-0" />
          <span className="min-w-0 flex-1 whitespace-pre-wrap">{hoursNote}</span>
        </p>
      ) : null}

      {message ? (
        <p role="status" className="w-full text-sm font-normal leading-normal text-muted">
          {message}
        </p>
      ) : (
        <div
          role="radiogroup"
          aria-label="예약 시간"
          className="grid w-full grid-cols-4 gap-2 md:grid-cols-5"
        >
          {slots.map((slot) => (
            <SlotButton key={slot.startAt} slot={slot} onSelect={onSelect} />
          ))}
        </div>
      )}

      <ul className="flex items-center gap-4 overflow-hidden" aria-label="범례">
        <li className="flex items-center gap-1.5 overflow-hidden">
          <span
            aria-hidden
            className="size-3.5 shrink-0 rounded border border-border-soft bg-surface"
          />
          <span className="text-xs font-normal leading-normal text-muted">선택 가능</span>
        </li>
        <li className="flex items-center gap-1.5 overflow-hidden">
          <span aria-hidden className="size-3.5 shrink-0 rounded bg-accent" />
          <span className="text-xs font-normal leading-normal text-muted">선택됨</span>
        </li>
        <li className="flex items-center gap-1.5 overflow-hidden">
          <span aria-hidden className="size-3.5 shrink-0 rounded bg-slot-disabled" />
          <span className="text-xs font-normal leading-normal text-muted">예약 불가</span>
        </li>
      </ul>
    </section>
  );
}

function SlotButton({ slot, onSelect }: { slot: TimeSlot; onSelect: (startAt: string) => void }) {
  const unavailable = slot.state === 'unavailable';
  const selected = slot.state === 'selected';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={unavailable}
      onClick={() => onSelect(slot.startAt)}
      className={`flex items-start justify-center overflow-hidden rounded-[10px] py-[11px] text-sm leading-normal ${
        selected
          ? 'bg-accent font-bold text-white'
          : unavailable
            ? 'bg-slot-disabled font-normal text-slot-disabled-fg line-through'
            : 'border border-border-soft bg-surface font-normal text-foreground'
      }`}
    >
      {slot.time}
    </button>
  );
}
