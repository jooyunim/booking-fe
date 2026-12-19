import Link from 'next/link';
import { Icon } from '@/components/icon';
import { StepHeading } from './step-heading';

export type CalendarDay = {
  /** `YYYY-MM-DD`. 달 밖 칸은 null */
  ymd: string | null;
  day: number | null;
  state?: 'muted' | 'available' | 'today' | 'selected';
};

type DateSectionProps = {
  monthLabel: string;
  weeks: readonly (readonly CalendarDay[])[];
  hint?: string;
  /** 예약 가능 범위 밖이면 null (버튼 비활성) */
  prevMonthHref: string | null;
  nextMonthHref: string | null;
  onSelect: (ymd: string) => void;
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

export function DateSection({
  monthLabel,
  weeks,
  hint,
  prevMonthHref,
  nextMonthHref,
  onSelect,
}: DateSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-2"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-2">
        <StepHeading step={2} title="날짜 선택" hint={hint} />
      </div>

      <div className="flex w-full items-center justify-between overflow-hidden">
        <MonthNav href={prevMonthHref} label="이전 달" icon="/icons/chevron-left-20.svg" />
        <p className="shrink-0 text-base font-bold leading-normal text-foreground">{monthLabel}</p>
        <MonthNav href={nextMonthHref} label="다음 달" icon="/icons/chevron-right.svg" />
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
              <DayCell
                key={cell.ymd ?? `${weekIndex}-${dayIndex}`}
                cell={cell}
                onSelect={onSelect}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function MonthNav({ href, label, icon }: { href: string | null; label: string; icon: string }) {
  if (!href) {
    return (
      <span aria-hidden className="shrink-0 opacity-30">
        <Icon src={icon} width={20} height={20} />
      </span>
    );
  }
  return (
    <Link href={href} replace scroll={false} aria-label={label} className="shrink-0">
      <Icon src={icon} width={20} height={20} />
    </Link>
  );
}

type DayCellProps = {
  cell: CalendarDay;
  onSelect: (ymd: string) => void;
};

function DayCell({ cell, onSelect }: DayCellProps) {
  const { ymd, day } = cell;
  if (ymd === null || day === null) {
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
        aria-label={`${day}일`}
        aria-pressed={selected}
        onClick={() => onSelect(ymd)}
        className={className}
      >
        {day}
      </button>
    </div>
  );
}
