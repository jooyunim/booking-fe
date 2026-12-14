import { Icon } from '@/components/icon';
import { StepHeading } from './step-heading';

export type CalendarDay = {
  day: number | null;
  state?: 'muted' | 'available' | 'today' | 'selected';
};

type DateSectionProps = {
  monthLabel: string;
  weeks: readonly (readonly CalendarDay[])[];
};

const WEEKDAYS = [
  { label: '일', sunday: true },
  { label: '월', sunday: false },
  { label: '화', sunday: false },
  { label: '수', sunday: false },
  { label: '목', sunday: false },
  { label: '금', sunday: false },
  { label: '토', sunday: false },
] as const;

export function DateSection({ monthLabel, weeks }: DateSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-2"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-2">
        <StepHeading step={2} title="날짜 선택" hint="일요일 휴무" />
      </div>

      <div className="flex w-full items-center justify-between overflow-hidden">
        <button type="button" aria-label="이전 달" className="shrink-0">
          <Icon src="/icons/chevron-left-20.svg" width={20} height={20} />
        </button>
        <p className="shrink-0 text-base font-bold leading-normal text-foreground">{monthLabel}</p>
        <button type="button" aria-label="다음 달" className="shrink-0">
          <Icon src="/icons/chevron-right.svg" width={20} height={20} />
        </button>
      </div>

      <div role="row" className="flex w-full items-start overflow-hidden" aria-hidden>
        {WEEKDAYS.map((weekday) => (
          <div
            key={weekday.label}
            className="flex min-w-0 flex-1 items-start justify-center overflow-hidden py-1.5"
          >
            <span
              className={`text-[13px] font-medium leading-normal ${
                weekday.sunday ? 'text-danger' : 'text-muted'
              }`}
            >
              {weekday.label}
            </span>
          </div>
        ))}
      </div>

      <div role="grid" aria-label={monthLabel} className="flex w-full flex-col gap-4">
        {weeks.map((week, weekIndex) => (
          <div
            key={`week-${weekIndex}`}
            role="row"
            className="flex w-full items-start gap-1 overflow-hidden"
          >
            {week.map((cell, dayIndex) => (
              <DayCell key={`${weekIndex}-${dayIndex}`} cell={cell} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

type DayCellProps = {
  cell: CalendarDay;
};

function DayCell({ cell }: DayCellProps) {
  if (cell.day === null) {
    return (
      <div role="gridcell" className="h-10 min-w-0 flex-1 rounded-[10px] md:h-11" aria-hidden />
    );
  }

  const state = cell.state ?? 'available';
  const selected = state === 'selected';
  const today = state === 'today';
  const muted = state === 'muted';

  const className = [
    'flex h-10 w-full items-center justify-center overflow-hidden rounded-[10px] text-sm leading-normal md:h-11',
    selected
      ? 'bg-accent font-bold text-white'
      : today
        ? 'border border-accent font-normal text-foreground'
        : muted
          ? 'font-normal text-calendar-muted'
          : 'font-normal text-foreground',
  ].join(' ');

  return (
    <div role="gridcell" aria-selected={selected || undefined} className="min-w-0 flex-1">
      <button
        type="button"
        disabled={muted}
        aria-label={`${cell.day}일`}
        aria-pressed={selected}
        className={className}
      >
        {cell.day}
      </button>
    </div>
  );
}
