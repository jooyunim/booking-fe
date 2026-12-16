import { Icon } from '@/components/icon';
import { StepHeading } from './step-heading';

export type TimeSlot = {
  time: string;
  state: 'available' | 'selected' | 'unavailable';
};

type TimeSectionProps = {
  hoursNote: string;
  slots: readonly TimeSlot[];
};

export function TimeSection({ hoursNote, slots }: TimeSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-3"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-3">
        <StepHeading step={3} title="시간 선택" hint="30분 단위" />
      </div>

      <p className="flex w-full items-center gap-2 overflow-hidden rounded-[10px] bg-summary px-3.5 py-2.5 text-[13px] font-normal leading-normal text-muted">
        <Icon src="/icons/info-16.svg" width={16} height={16} className="shrink-0" />
        <span className="min-w-0 flex-1 whitespace-pre-wrap">{hoursNote}</span>
      </p>

      <div
        role="radiogroup"
        aria-label="예약 시간"
        className="grid w-full grid-cols-4 gap-2 md:grid-cols-5"
      >
        {slots.map((slot) => (
          <SlotButton key={slot.time} slot={slot} />
        ))}
      </div>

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

function SlotButton({ slot }: { slot: TimeSlot }) {
  const unavailable = slot.state === 'unavailable';
  const selected = slot.state === 'selected';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={unavailable}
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
