'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { StatusBadge } from '@/components/reservation-list/status-badge';
import { CancelConfirmModal } from '@/components/studio/cancel-confirm-modal';
import { reservationErrorMessage } from '@/lib/reservation/error-message';
import {
  formatServiceSummary,
  formatTimeRange,
  formatYmdLabel,
  toDisplayStatus,
} from '@/lib/reservation/format';
import {
  addDaysYmd,
  buildMonthWeeks,
  kstYmdOf,
  parseYmd,
  shiftMonth,
  toYmd,
  weekdayOfYmd,
  weekOfYmd,
  WEEKDAY_LABELS,
  type Ymd,
} from '@/lib/reservation/kst';
import { useDesignerReservations, useUpdateReservationStatus } from '@/lib/reservation/queries';
import type { Reservation } from '@/lib/reservation/schema';
import type { ReservationOutcome } from '@/lib/reservation/client-api';

export type ReservationsMobileView = 'week' | 'month';

type DotCount = 0 | 1 | 2 | 3;

type PanelState = {
  date: Ymd;
  view: ReservationsMobileView;
};

/** 화면 상태(선택 날짜·보기·취소 모달)는 URL 쿼리로 둔다. */
const panelHref = ({ date, view }: PanelState, cancel?: string): string => {
  const search = new URLSearchParams({ date });
  if (view === 'month') search.set('view', 'month');
  if (cancel) search.set('cancel', cancel);
  return `/studio/reservations?${search.toString()}`;
};

const toDotCount = (count: number): DotCount =>
  count >= 3 ? 3 : count === 2 ? 2 : count === 1 ? 1 : 0;

function ReservationDots({ count, selected = false }: { count: DotCount; selected?: boolean }) {
  if (count === 0) {
    return <span aria-hidden className="h-1.5 w-1" />;
  }

  return (
    <span aria-hidden className="flex h-1.5 items-center justify-center gap-[3px]">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`size-1 rounded-full ${selected ? 'bg-white' : 'bg-accent'}`}
        />
      ))}
    </span>
  );
}

type DayInfo = {
  ymd: Ymd;
  selected: boolean;
  off: boolean;
  dots: DotCount;
  href: string;
};

function CalendarDayCell({ day }: { day: DayInfo | null }) {
  if (day === null) {
    return <div className="h-[50px] min-w-0 flex-1 rounded-xl md:h-[52px]" />;
  }

  const dayNumber = parseYmd(day.ymd).day;
  const base =
    'flex h-[50px] min-w-0 flex-1 flex-col items-center justify-center gap-[3px] overflow-hidden rounded-xl md:h-[52px]';

  if (day.selected) {
    return (
      <Link
        href={day.href}
        replace
        scroll={false}
        aria-current="date"
        className={`${base} bg-accent`}
      >
        <span className="text-sm font-bold leading-normal text-white">{dayNumber}</span>
        <ReservationDots count={day.dots} selected />
      </Link>
    );
  }

  if (day.off && day.dots === 0) {
    return (
      <Link href={day.href} replace scroll={false} className={base}>
        <span className="text-sm font-normal leading-normal text-calendar-muted">{dayNumber}</span>
        <span className="text-[9px] font-normal leading-normal text-neutral-badge-fg">휴무</span>
      </Link>
    );
  }

  return (
    <Link href={day.href} replace scroll={false} className={base}>
      <span className="text-sm font-normal leading-normal text-foreground">{dayNumber}</span>
      <ReservationDots count={day.dots} />
    </Link>
  );
}

function ViewToggle({ state }: { state: PanelState }) {
  const activeClass =
    'rounded-lg bg-surface px-3.5 py-1.5 text-[13px] font-bold leading-normal text-foreground';
  const inactiveClass =
    'rounded-lg px-3.5 py-1.5 text-[13px] font-normal leading-normal text-muted';

  return (
    <div
      role="group"
      aria-label="보기 전환"
      className="flex shrink-0 items-start gap-0.5 overflow-hidden rounded-[10px] bg-chip p-[3px]"
    >
      <Link
        href={panelHref({ ...state, view: 'week' })}
        replace
        scroll={false}
        aria-pressed={state.view === 'week'}
        className={state.view === 'week' ? activeClass : inactiveClass}
      >
        주
      </Link>
      <Link
        href={panelHref({ ...state, view: 'month' })}
        replace
        scroll={false}
        aria-pressed={state.view === 'month'}
        className={state.view === 'month' ? activeClass : inactiveClass}
      >
        월
      </Link>
    </div>
  );
}

function NavLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  return (
    <Link href={href} replace scroll={false} aria-label={label} className="shrink-0">
      <Icon src={icon} width={20} height={20} />
    </Link>
  );
}

type CalendarProps = {
  state: PanelState;
  todayYmd: Ymd;
  dayInfo: (ymd: Ymd) => DayInfo;
};

function ReservationsWeekCalendar({ state, dayInfo }: CalendarProps) {
  const days = weekOfYmd(state.date);
  const first = parseYmd(days[0] ?? state.date);
  const last = parseYmd(days[6] ?? state.date);

  return (
    <section
      aria-labelledby="studio-reservations-week-heading"
      className="flex w-full shrink-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-border bg-surface p-4 md:hidden"
    >
      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <NavLink
            href={panelHref({ ...state, date: addDaysYmd(state.date, -7) })}
            label="이전 주"
            icon="/icons/chevron-left-20.svg"
          />
          <h2
            id="studio-reservations-week-heading"
            className="text-base font-bold leading-normal text-foreground"
          >
            {`${String(first.month)}월 ${String(first.day)}일 – ${String(last.month)}월 ${String(last.day)}일`}
          </h2>
          <NavLink
            href={panelHref({ ...state, date: addDaysYmd(state.date, 7) })}
            label="다음 주"
            icon="/icons/chevron-right.svg"
          />
        </div>

        <ViewToggle state={state} />
      </div>

      <div className="flex w-full items-start gap-[3px] overflow-hidden pt-1.5">
        {days.map((ymd) => {
          const day = dayInfo(ymd);
          const sunday = weekdayOfYmd(ymd) === 0;
          const weekdayClass = day.selected ? 'text-white' : sunday ? 'text-danger' : 'text-muted';
          const dayClass = day.selected
            ? 'font-bold text-white'
            : day.off
              ? 'font-normal text-neutral-badge-fg'
              : 'font-normal text-foreground';

          return (
            <Link
              key={ymd}
              href={day.href}
              replace
              scroll={false}
              aria-current={day.selected ? 'date' : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1.5 overflow-hidden rounded-[14px] py-2.5 ${
                day.selected ? 'bg-accent' : ''
              }`}
            >
              <span className={`text-xs font-medium leading-normal ${weekdayClass}`}>
                {WEEKDAY_LABELS[weekdayOfYmd(ymd)]}
              </span>
              <span className={`text-base leading-normal ${dayClass}`}>{parseYmd(ymd).day}</span>
              <ReservationDots count={day.dots} selected={day.selected} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ReservationsCalendar({
  state,
  todayYmd,
  dayInfo,
  className,
}: CalendarProps & { className?: string }) {
  const { year, month } = parseYmd(state.date);
  const weeks = buildMonthWeeks(year, month);
  const prev = shiftMonth(year, month, -1);
  const next = shiftMonth(year, month, 1);
  const compact = state.view === 'month';

  return (
    <section
      aria-labelledby="studio-reservations-calendar-heading"
      className={`flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface md:w-[400px] ${
        compact ? 'gap-2.5 p-4 md:gap-3 md:p-5' : 'gap-3 p-5'
      } ${className ?? ''}`}
    >
      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <NavLink
            href={panelHref({ ...state, date: toYmd({ ...prev, day: 1 }) })}
            label="이전 달"
            icon="/icons/chevron-left-20.svg"
          />
          <h2
            id="studio-reservations-calendar-heading"
            className="text-base font-bold leading-normal text-foreground"
          >
            {`${String(year)}년 ${String(month)}월`}
          </h2>
          <NavLink
            href={panelHref({ ...state, date: toYmd({ ...next, day: 1 }) })}
            label="다음 달"
            icon="/icons/chevron-right.svg"
          />
        </div>

        <div className="flex items-center gap-2 overflow-hidden">
          <Link
            href={panelHref({ ...state, date: todayYmd })}
            replace
            scroll={false}
            className="hidden items-center justify-center overflow-hidden rounded-lg border border-border-soft bg-surface px-3 py-1.5 text-xs font-medium leading-normal text-foreground md:flex"
          >
            오늘
          </Link>
          <ViewToggle state={state} />
        </div>
      </div>

      <div className="flex w-full items-start overflow-hidden" aria-hidden>
        {WEEKDAY_LABELS.map((label, weekday) => (
          <div
            key={label}
            className="flex min-w-0 flex-1 items-start justify-center overflow-hidden py-1"
          >
            <span
              className={`text-xs font-medium leading-normal ${
                weekday === 0 ? 'text-danger' : 'text-muted'
              }`}
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="flex w-full items-start gap-[3px] overflow-hidden">
          {week.map((ymd, dayIndex) => (
            <CalendarDayCell
              key={ymd ?? `empty-${weekIndex}-${dayIndex}`}
              day={ymd === null ? null : dayInfo(ymd)}
            />
          ))}
        </div>
      ))}

      <div className="hidden items-center gap-3.5 overflow-hidden pt-1 md:flex">
        <div className="flex items-center gap-1.5 overflow-hidden">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-accent" />
          <span className="text-xs font-normal leading-normal text-muted">예약 있음</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-hidden">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-neutral-badge-fg" />
          <span className="text-xs font-normal leading-normal text-muted">휴무</span>
        </div>
      </div>
    </section>
  );
}

function DayReservationsMessage({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex w-full flex-col items-center gap-3 overflow-hidden py-14">
      <span
        aria-hidden
        className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[32px] bg-chip"
      >
        <Icon src="/icons/calendar-28.svg" width={28} height={28} />
      </span>
      <p className="text-[17px] font-bold leading-normal text-foreground">{title}</p>
      <p className="text-[13px] font-normal leading-normal text-muted">{description}</p>
    </div>
  );
}

const BUTTON_BASE =
  'flex items-center justify-center overflow-hidden rounded-[10px] px-4 py-[9px] text-[13px] font-medium leading-normal md:px-[18px] md:py-2.5';

function DisabledActionButton({ label }: { label: string }) {
  return (
    <button type="button" disabled className={`${BUTTON_BASE} bg-chip text-neutral-badge-fg`}>
      {label}
    </button>
  );
}

type RowActionsProps = {
  reservation: Reservation;
  todayYmd: Ymd;
  cancelHref: string;
  busy: boolean;
  onOutcome: (id: string, status: ReservationOutcome) => void;
};

/**
 * 예약 상태별 버튼 (BE 규칙): RESERVED → 취소·완료·노쇼,
 * 완료 ↔ 노쇼 상호 변경은 예약 당일(KST)까지만, 취소된 예약은 모두 비활성.
 */
function RowActions({ reservation, todayYmd, cancelHref, busy, onOutcome }: RowActionsProps) {
  const { id, reservationStatus } = reservation;
  const sameDay = kstYmdOf(reservation.startAt) === todayYmd;

  if (reservationStatus === 'RESERVED') {
    return (
      <>
        <Link
          href={cancelHref}
          replace
          scroll={false}
          className={`${BUTTON_BASE} border border-danger-border bg-surface text-danger`}
        >
          취소
        </Link>
        <button
          type="button"
          disabled={busy}
          onClick={() => onOutcome(id, 'COMPLETED')}
          className={`${BUTTON_BASE} bg-accent text-white disabled:opacity-60`}
        >
          완료
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onOutcome(id, 'NO_SHOW')}
          className={`${BUTTON_BASE} border border-border-soft bg-surface text-foreground disabled:opacity-60`}
        >
          노쇼
        </button>
      </>
    );
  }

  if (reservationStatus === 'COMPLETED' || reservationStatus === 'NO_SHOW') {
    const target: ReservationOutcome = reservationStatus === 'COMPLETED' ? 'NO_SHOW' : 'COMPLETED';
    return (
      <>
        <DisabledActionButton label="취소" />
        {sameDay ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onOutcome(id, target)}
            className={`${BUTTON_BASE} border border-border-soft bg-surface text-foreground disabled:opacity-60`}
          >
            {target === 'NO_SHOW' ? '노쇼로 변경' : '완료로 변경'}
          </button>
        ) : null}
      </>
    );
  }

  return (
    <>
      <DisabledActionButton label="취소" />
      <DisabledActionButton label="완료" />
      <DisabledActionButton label="노쇼" />
    </>
  );
}

function ReservationRow({ reservation, ...actionProps }: RowActionsProps) {
  const note = reservation.requestMessage?.trim();

  return (
    <article className="flex w-full flex-col gap-2.5 overflow-hidden py-4">
      <div className="flex w-full items-center justify-between overflow-hidden">
        <h3 className="flex items-center gap-2 overflow-hidden text-base font-bold leading-normal text-foreground md:text-[17px]">
          <span>{formatTimeRange(reservation.startAt, reservation.endAt)}</span>
          <span className="text-[15px] font-normal text-muted">·</span>
          <span>{reservation.client.name}</span>
        </h3>
        <StatusBadge status={toDisplayStatus(reservation.reservationStatus)} />
      </div>

      <p className="text-[13px] font-normal leading-normal text-muted">
        {formatServiceSummary(reservation.service)}
      </p>

      {note ? (
        <p className="flex w-full items-start gap-1.5 overflow-hidden rounded-lg bg-summary px-3 py-2 text-[13px] leading-normal">
          <span className="shrink-0 text-xs font-bold text-brand">요청</span>
          <span className="min-w-0 flex-1 font-normal text-foreground">“{note}”</span>
        </p>
      ) : null}

      <div className="flex items-start gap-2 overflow-hidden">
        <RowActions reservation={reservation} {...actionProps} />
      </div>
    </article>
  );
}

function SameDayNotice({ className }: { className: string }) {
  return (
    <p
      className={`w-full items-center gap-2 overflow-hidden rounded-[10px] bg-success-bg px-3.5 py-[11px] text-[13px] font-medium leading-normal text-success ${className}`}
    >
      <Icon src="/icons/info-success.svg" width={16} height={16} className="shrink-0" />
      <span className="min-w-0 flex-1">
        오늘 예약은 완료 ↔ 노쇼를 이날 23:59까지 서로 바꿀 수 있어요.
      </span>
    </p>
  );
}

type ReservationsPanelProps = {
  designerId: string;
  todayYmd: Ymd;
  selectedDate: Ymd;
  mobileView: ReservationsMobileView;
  /** 주간 영업이 없는 요일 (0=일). 휴무 표시용 */
  closedWeekdays: readonly number[];
  cancelId?: string;
};

export function ReservationsPanel({
  designerId,
  todayYmd,
  selectedDate,
  mobileView,
  closedWeekdays,
  cancelId,
}: ReservationsPanelProps) {
  const reservations = useDesignerReservations(designerId);
  const updateStatus = useUpdateReservationStatus(designerId);
  const state: PanelState = { date: selectedDate, view: mobileView };

  const all = reservations.data ?? [];
  // 취소된 예약은 달력 점(예약 있음)에서 뺀다.
  const activeCountByDay = new Map<Ymd, number>();
  for (const item of all) {
    if (toDisplayStatus(item.reservationStatus) === 'canceled') continue;
    const ymd = kstYmdOf(item.startAt);
    activeCountByDay.set(ymd, (activeCountByDay.get(ymd) ?? 0) + 1);
  }

  const dayInfo = (ymd: Ymd): DayInfo => ({
    ymd,
    selected: ymd === selectedDate,
    off: closedWeekdays.includes(weekdayOfYmd(ymd)),
    dots: toDotCount(activeCountByDay.get(ymd) ?? 0),
    href: panelHref({ ...state, date: ymd }),
  });

  const dayReservations = all
    .filter((item) => kstYmdOf(item.startAt) === selectedDate)
    .sort((a, b) => a.startAt.localeCompare(b.startAt));
  const canceling = all.find(
    (item) => item.id === cancelId && item.reservationStatus === 'RESERVED',
  );

  const isToday = selectedDate === todayYmd;
  const dayLabel = formatYmdLabel(selectedDate);
  const dayMeta = `${isToday ? '오늘 · ' : ''}${String(dayReservations.length)}건`;
  const showSameDayNotice = isToday && dayReservations.length > 0;
  const showWeekOnMobile = mobileView === 'week';

  const onOutcome = (id: string, status: ReservationOutcome) => {
    updateStatus.mutate({ id, status });
  };

  const listBody = (() => {
    if (reservations.isPending) {
      return (
        <p role="status" className="py-14 text-center text-sm text-muted">
          예약을 불러오는 중이에요.
        </p>
      );
    }
    if (reservations.isError) {
      return (
        <p role="alert" className="py-14 text-center text-sm font-medium text-danger">
          {reservationErrorMessage(reservations.error, '예약을 불러오지 못했어요.')}
        </p>
      );
    }
    if (dayReservations.length === 0) {
      return (
        <DayReservationsMessage
          title="이 날은 예약이 없어요"
          description="다른 날짜를 선택해 예약을 확인해 보세요."
        />
      );
    }
    return (
      <>
        {showSameDayNotice ? <SameDayNotice className="flex md:hidden" /> : null}
        {updateStatus.isError ? (
          <p role="alert" className="pt-3 text-sm font-medium text-danger">
            {reservationErrorMessage(updateStatus.error, '예약 상태를 바꾸지 못했어요.')}
          </p>
        ) : null}
        <div aria-hidden className="mt-3 h-px w-full bg-border md:hidden" />
        {dayReservations.map((reservation, index) => (
          <Fragment key={reservation.id}>
            {index > 0 ? <div aria-hidden className="h-px w-full bg-border" /> : null}
            <ReservationRow
              reservation={reservation}
              todayYmd={todayYmd}
              cancelHref={panelHref(state, reservation.id)}
              busy={updateStatus.isPending}
              onOutcome={onOutcome}
            />
          </Fragment>
        ))}
      </>
    );
  })();

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col overflow-hidden">
      <h1 id="studio-reservations-heading" className="sr-only">
        예약 관리
      </h1>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:flex-row md:items-start md:gap-5">
        {showWeekOnMobile ? (
          <ReservationsWeekCalendar state={state} todayYmd={todayYmd} dayInfo={dayInfo} />
        ) : null}
        <ReservationsCalendar
          state={state}
          todayYmd={todayYmd}
          dayInfo={dayInfo}
          className={showWeekOnMobile ? 'hidden md:flex' : undefined}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:gap-4">
          <section
            aria-labelledby="studio-day-reservations-heading"
            className="flex w-full flex-col gap-3.5 overflow-hidden md:gap-0"
          >
            <h2
              id="studio-day-reservations-heading"
              className="text-sm font-medium leading-normal text-muted md:sr-only"
            >
              {dayLabel} 예약
            </h2>

            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-[18px] md:p-6">
              <header className="hidden w-full flex-col gap-4 overflow-hidden md:flex">
                <div className="flex w-full flex-col gap-[3px] overflow-hidden">
                  <p className="text-[17px] font-bold leading-normal text-foreground">
                    {dayLabel} 예약
                  </p>
                  <p className="text-[13px] font-normal leading-normal text-muted">{dayMeta}</p>
                </div>

                {showSameDayNotice ? <SameDayNotice className="flex" /> : null}
              </header>

              {listBody}
            </div>
          </section>
        </div>
      </div>

      {canceling ? (
        <CancelConfirmModal
          designerId={designerId}
          reservation={canceling}
          closeHref={panelHref(state)}
        />
      ) : null}
    </div>
  );
}
