import { Fragment } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icon';
import { StatusBadge } from '@/components/reservation-list/status-badge';
import {
  CALENDAR_MONTH_LABEL,
  CANCEL_REQUESTS,
  EMPTY_DAY_LABEL,
  EMPTY_DAY_META,
  EMPTY_MOBILE_DAY_LABEL,
  EMPTY_WEEK_STRIP_DAYS,
  getCalendarWeeks,
  SELECTED_DAY_LABEL,
  SELECTED_DAY_META,
  TODAY_RESERVATIONS,
  WEEK_STRIP_DAYS,
  WEEK_STRIP_LABEL,
  type CalendarDay,
  type CancelRequestItem,
  type StudioReservationAction,
  type StudioReservationItem,
  type WeekStripDay,
} from '@/components/studio/reservations-data';

export type ReservationsMobileView = 'week' | 'month';

const WEEKDAYS = [
  { label: '일', sunday: true },
  { label: '월' },
  { label: '화' },
  { label: '수' },
  { label: '목' },
  { label: '금' },
  { label: '토' },
] as const;

const REFUND_OPTIONS = [
  { id: 'full', label: '전액 환불' },
  { id: 'partial', label: '부분 환불' },
  { id: 'none', label: '환불 없음' },
] as const;

function ReservationDots({
  count,
  selected = false,
}: {
  count: 0 | 1 | 2 | 3;
  selected?: boolean;
}) {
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

function CalendarDayCell({ day }: { day: CalendarDay }) {
  if (day.type === 'empty') {
    return <div className="h-[50px] min-w-0 flex-1 rounded-xl md:h-[52px]" />;
  }

  if (day.off) {
    return (
      <div className="flex h-[50px] min-w-0 flex-1 flex-col items-center justify-center gap-[3px] overflow-hidden rounded-xl md:h-[52px]">
        <span className="text-sm font-normal leading-normal text-calendar-muted">{day.day}</span>
        <span className="text-[9px] font-normal leading-normal text-neutral-badge-fg">휴무</span>
      </div>
    );
  }

  if (day.selected) {
    return (
      <div className="flex h-[50px] min-w-0 flex-1 flex-col items-center justify-center gap-[3px] overflow-hidden rounded-xl bg-accent md:h-[52px]">
        <span className="text-sm font-bold leading-normal text-white">{day.day}</span>
        <ReservationDots count={day.reservationDots ?? 0} selected />
      </div>
    );
  }

  return (
    <div className="flex h-[50px] min-w-0 flex-1 flex-col items-center justify-center gap-[3px] overflow-hidden rounded-xl md:h-[52px]">
      <span className="text-sm font-normal leading-normal text-foreground">{day.day}</span>
      <ReservationDots count={day.reservationDots ?? 0} />
    </div>
  );
}

function ViewToggle({
  active,
  empty = false,
}: {
  active: ReservationsMobileView;
  empty?: boolean;
}) {
  const weekClass =
    active === 'week'
      ? 'rounded-lg bg-surface px-3.5 py-1.5 text-[13px] font-bold leading-normal text-foreground'
      : 'rounded-lg px-3.5 py-1.5 text-[13px] font-normal leading-normal text-muted';
  const monthClass =
    active === 'month'
      ? 'rounded-lg bg-surface px-3.5 py-1.5 text-[13px] font-bold leading-normal text-foreground'
      : 'rounded-lg px-3.5 py-1.5 text-[13px] font-normal leading-normal text-muted';
  const weekHref = empty ? '/studio/reservations?empty=1' : '/studio/reservations';
  const monthHref = empty
    ? '/studio/reservations?empty=1&view=month'
    : '/studio/reservations?view=month';

  return (
    <div
      role="group"
      aria-label="보기 전환"
      className="flex shrink-0 items-start gap-0.5 overflow-hidden rounded-[10px] bg-chip p-[3px]"
    >
      <Link href={weekHref} aria-pressed={active === 'week'} className={weekClass}>
        주
      </Link>
      <Link href={monthHref} aria-pressed={active === 'month'} className={monthClass}>
        월
      </Link>
    </div>
  );
}

function WeekStripDayCell({ day }: { day: WeekStripDay }) {
  const weekdayClass = day.selected ? 'text-white' : day.sunday ? 'text-danger' : 'text-muted';
  const dayClass = day.selected
    ? 'font-bold text-white'
    : day.muted
      ? 'font-normal text-neutral-badge-fg'
      : 'font-normal text-foreground';

  return (
    <div
      className={`flex min-w-0 flex-1 flex-col items-center gap-1.5 overflow-hidden rounded-[14px] py-2.5 ${
        day.selected ? 'bg-accent' : ''
      }`}
    >
      <span className={`text-xs font-medium leading-normal ${weekdayClass}`}>{day.weekday}</span>
      <span className={`text-base leading-normal ${dayClass}`}>{day.day}</span>
      <ReservationDots count={day.reservationDots ?? 0} selected={day.selected} />
    </div>
  );
}

function ReservationsWeekCalendar({
  days = WEEK_STRIP_DAYS,
  empty = false,
}: {
  days?: readonly WeekStripDay[];
  empty?: boolean;
}) {
  return (
    <section
      aria-labelledby="studio-reservations-week-heading"
      className="flex w-full shrink-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-border bg-surface p-4 md:hidden"
    >
      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <button type="button" aria-label="이전 주" className="shrink-0">
            <Icon src="/icons/chevron-left-20.svg" width={20} height={20} />
          </button>
          <h2
            id="studio-reservations-week-heading"
            className="text-base font-bold leading-normal text-foreground"
          >
            {WEEK_STRIP_LABEL}
          </h2>
          <button type="button" aria-label="다음 주" className="shrink-0">
            <Icon src="/icons/chevron-right.svg" width={20} height={20} />
          </button>
        </div>

        <ViewToggle active="week" empty={empty} />
      </div>

      <div className="flex w-full items-start gap-[3px] overflow-hidden pt-1.5">
        {days.map((day) => (
          <WeekStripDayCell key={`${day.weekday}-${day.day}`} day={day} />
        ))}
      </div>
    </section>
  );
}

function ReservationsCalendar({
  selectedDay,
  className,
  compact = false,
  empty = false,
}: {
  selectedDay: number;
  className?: string;
  compact?: boolean;
  empty?: boolean;
}) {
  const weeks = getCalendarWeeks(selectedDay);

  return (
    <section
      aria-labelledby="studio-reservations-calendar-heading"
      className={`flex w-full shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface md:w-[400px] ${
        compact ? 'gap-2.5 p-4 md:gap-3 md:p-5' : 'gap-3 p-5'
      } ${className ?? ''}`}
    >
      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <button type="button" aria-label="이전 달" className="shrink-0">
            <Icon src="/icons/chevron-left-20.svg" width={20} height={20} />
          </button>
          <h2
            id="studio-reservations-calendar-heading"
            className="text-base font-bold leading-normal text-foreground"
          >
            {CALENDAR_MONTH_LABEL}
          </h2>
          <button type="button" aria-label="다음 달" className="shrink-0">
            <Icon src="/icons/chevron-right.svg" width={20} height={20} />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-hidden">
          <button
            type="button"
            className="hidden items-center justify-center overflow-hidden rounded-lg border border-border-soft bg-surface px-3 py-1.5 text-xs font-medium leading-normal text-foreground md:flex"
          >
            오늘
          </button>
          <ViewToggle active="month" empty={empty} />
        </div>
      </div>

      <div className="flex w-full items-start overflow-hidden">
        {WEEKDAYS.map((weekday) => (
          <div
            key={weekday.label}
            className="flex min-w-0 flex-1 items-start justify-center overflow-hidden py-1"
          >
            <span
              className={`text-xs font-medium leading-normal ${
                'sunday' in weekday && weekday.sunday ? 'text-danger' : 'text-muted'
              }`}
            >
              {weekday.label}
            </span>
          </div>
        ))}
      </div>

      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="flex w-full items-start gap-[3px] overflow-hidden">
          {week.map((day, dayIndex) => (
            <CalendarDayCell
              key={day.type === 'empty' ? `empty-${weekIndex}-${dayIndex}` : `day-${day.day}`}
              day={day}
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

function DayReservationsEmpty() {
  return (
    <div className="flex w-full flex-col items-center gap-3 overflow-hidden py-14">
      <span
        aria-hidden
        className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[32px] bg-chip"
      >
        <Icon src="/icons/calendar-28.svg" width={28} height={28} />
      </span>
      <p className="text-[17px] font-bold leading-normal text-foreground">이 날은 예약이 없어요</p>
      <p className="text-[13px] font-normal leading-normal text-muted">
        다른 날짜를 선택해 예약을 확인해 보세요.
      </p>
    </div>
  );
}

function WarningBadge({ children }: { children: string }) {
  return (
    <span className="shrink-0 overflow-hidden rounded-xl bg-warning-bg px-2.5 py-1 text-xs font-bold leading-normal text-warning">
      {children}
    </span>
  );
}

function CancelRequestRow({ item }: { item: CancelRequestItem }) {
  return (
    <article className="flex w-full flex-col gap-2.5 overflow-hidden py-4">
      <div className="flex w-full items-center justify-between overflow-hidden">
        <h4 className="flex items-center gap-2 overflow-hidden text-base font-bold leading-normal text-foreground">
          <span>{item.timeRange}</span>
          <span className="text-[15px] font-normal text-muted">·</span>
          <span>{item.customerName}</span>
        </h4>
        <WarningBadge>요청 대기</WarningBadge>
      </div>

      <p className="w-full text-[13px] font-normal leading-normal text-muted">
        {item.serviceSummary}
        {'  ·  “'}
        {item.requestNote}
        {'”'}
      </p>

      {item.expanded ? (
        <>
          <div
            role="radiogroup"
            aria-label="환불 옵션"
            className="flex w-full flex-col gap-2.5 overflow-hidden"
          >
            {REFUND_OPTIONS.map((option) => {
              const selected = item.selectedRefund === option.id;

              return (
                <div
                  key={option.id}
                  role="radio"
                  aria-checked={selected}
                  className={`flex w-full items-center gap-2.5 overflow-hidden rounded-[10px] border px-3.5 py-3 ${
                    selected ? 'border-accent bg-role-selected' : 'border-border-soft bg-surface'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border ${
                      selected ? 'border-accent bg-accent' : 'border-border-soft bg-surface'
                    }`}
                  >
                    {selected ? <Icon src="/icons/check-white.svg" width={12} height={12} /> : null}
                  </span>
                  <span
                    className={`text-sm leading-normal text-foreground ${
                      selected ? 'font-bold' : 'font-normal'
                    }`}
                  >
                    {option.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2 overflow-hidden">
            <button
              type="button"
              className="flex items-center justify-center overflow-hidden rounded-[10px] bg-accent px-[18px] py-[11px] text-sm font-medium leading-normal text-white"
            >
              요청 승인
            </button>
            <button
              type="button"
              className="flex items-center justify-center overflow-hidden rounded-[10px] border border-danger-border bg-surface px-[18px] py-[11px] text-sm font-medium leading-normal text-danger"
            >
              요청 거절
            </button>
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            className="flex w-fit items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-4 py-2.5 text-sm font-medium leading-normal text-foreground"
          >
            환불 선택 후 처리
          </button>
          <p className="text-xs font-normal leading-normal text-hint">
            펼치면 환불 옵션 + 승인/거절이 나타나요.
          </p>
        </>
      )}
    </article>
  );
}

function actionLabel(action: StudioReservationAction): string {
  switch (action.kind) {
    case 'cancel':
      return '취소';
    case 'complete':
      return '완료';
    case 'no_show':
      return '노쇼';
    case 'change_to_no_show':
      return '노쇼로 변경';
    case 'change_to_complete':
      return '완료로 변경';
  }
}

function ReservationActionButton({ action }: { action: StudioReservationAction }) {
  const label = actionLabel(action);
  const disabled = 'disabled' in action && action.disabled;

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        className="flex items-center justify-center overflow-hidden rounded-[10px] bg-chip px-4 py-[9px] text-[13px] font-medium leading-normal text-neutral-badge-fg md:px-[18px] md:py-2.5"
      >
        {label}
      </button>
    );
  }

  if (action.kind === 'cancel') {
    return (
      <button
        type="button"
        className="flex items-center justify-center overflow-hidden rounded-[10px] border border-danger-border bg-surface px-4 py-[9px] text-[13px] font-medium leading-normal text-danger md:px-[18px] md:py-2.5"
      >
        {label}
      </button>
    );
  }

  if (action.kind === 'complete') {
    return (
      <button
        type="button"
        className="flex items-center justify-center overflow-hidden rounded-[10px] bg-accent px-4 py-[9px] text-[13px] font-medium leading-normal text-white md:px-[18px] md:py-2.5"
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="flex items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-4 py-[9px] text-[13px] font-medium leading-normal text-foreground md:px-[18px] md:py-2.5"
    >
      {label}
    </button>
  );
}

function TodayReservationRow({ item }: { item: StudioReservationItem }) {
  return (
    <article className="flex w-full flex-col gap-2.5 overflow-hidden py-4">
      <div className="flex w-full items-center justify-between overflow-hidden">
        <h4 className="flex items-center gap-2 overflow-hidden text-base font-bold leading-normal text-foreground md:text-[17px]">
          <span>{item.timeRange}</span>
          <span className="text-[15px] font-normal text-muted">·</span>
          <span>{item.customerName}</span>
        </h4>
        <StatusBadge status={item.status} />
      </div>

      <p className="text-[13px] font-normal leading-normal text-muted">{item.serviceSummary}</p>

      {item.requestNote ? (
        <p className="flex w-full items-start gap-1.5 overflow-hidden rounded-lg bg-summary px-3 py-2 text-[13px] leading-normal">
          <span className="shrink-0 text-xs font-bold text-brand">요청</span>
          <span className="min-w-0 flex-1 font-normal text-foreground">“{item.requestNote}”</span>
        </p>
      ) : null}

      <div className="flex items-start gap-2 overflow-hidden">
        {item.actions.map((action) => (
          <ReservationActionButton key={`${item.id}-${action.kind}`} action={action} />
        ))}
      </div>
    </article>
  );
}

type ReservationsPanelProps = {
  empty?: boolean;
  mobileView?: ReservationsMobileView;
};

export function ReservationsPanel({ empty = false, mobileView = 'week' }: ReservationsPanelProps) {
  const selectedDay = empty ? 8 : 5;
  const mobileDayLabel = empty
    ? mobileView === 'week'
      ? EMPTY_MOBILE_DAY_LABEL
      : EMPTY_DAY_LABEL
    : SELECTED_DAY_LABEL;
  const desktopDayLabel = empty ? EMPTY_DAY_LABEL : SELECTED_DAY_LABEL;
  const dayMeta = empty ? EMPTY_DAY_META : SELECTED_DAY_META;
  const showWeekOnMobile = mobileView === 'week';
  const showMonthOnMobile = mobileView === 'month';
  const hideCancelOnMobile = mobileView === 'month';

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col overflow-hidden">
      <h1 id="studio-reservations-heading" className="sr-only">
        예약 관리
      </h1>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:flex-row md:items-start md:gap-5">
        {showWeekOnMobile ? (
          <ReservationsWeekCalendar
            empty={empty}
            days={empty ? EMPTY_WEEK_STRIP_DAYS : WEEK_STRIP_DAYS}
          />
        ) : null}
        <ReservationsCalendar
          selectedDay={selectedDay}
          empty={empty}
          compact={showMonthOnMobile}
          className={showWeekOnMobile ? 'hidden md:flex' : undefined}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:gap-4">
          {empty ? null : (
            <section
              aria-labelledby="studio-cancel-requests-heading"
              className={`flex w-full flex-col gap-3.5 overflow-hidden md:gap-4 ${
                hideCancelOnMobile ? 'hidden md:flex' : ''
              }`}
            >
              <h2
                id="studio-cancel-requests-heading"
                className="text-sm font-medium leading-normal text-muted"
              >
                취소 요청 · {CANCEL_REQUESTS.length}건
              </h2>

              <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-[18px] md:p-[22px]">
                <div className="flex w-full items-center justify-between overflow-hidden">
                  <h3 className="text-base font-bold leading-normal text-foreground">요청 대기</h3>
                  <WarningBadge>처리 필요</WarningBadge>
                </div>

                {CANCEL_REQUESTS.map((item, index) => (
                  <Fragment key={item.id}>
                    {index > 0 ? <div aria-hidden className="h-px w-full bg-border" /> : null}
                    <CancelRequestRow item={item} />
                  </Fragment>
                ))}
              </div>
            </section>
          )}

          <section
            aria-label={`${desktopDayLabel} 예약`}
            className="flex w-full flex-col gap-3.5 overflow-hidden md:gap-0"
          >
            <h2 className="text-sm font-medium leading-normal text-muted md:hidden">
              {mobileDayLabel} 예약
            </h2>

            <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-[18px] md:p-6">
              <header
                className={`hidden w-full flex-col overflow-hidden md:flex ${
                  empty ? 'gap-[3px]' : 'gap-4'
                }`}
              >
                <div className="flex w-full flex-col gap-[3px] overflow-hidden">
                  <h2 className="text-[17px] font-bold leading-normal text-foreground">
                    {desktopDayLabel} 예약
                  </h2>
                  <p className="text-[13px] font-normal leading-normal text-muted">{dayMeta}</p>
                </div>

                {empty ? null : (
                  <p className="flex w-full items-center gap-2 overflow-hidden rounded-[10px] bg-success-bg px-3.5 py-[11px] text-[13px] font-medium leading-normal text-success">
                    <Icon
                      src="/icons/info-success.svg"
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span className="min-w-0 flex-1">
                      오늘 예약은 완료 ↔ 노쇼를 이날 23:59까지 서로 바꿀 수 있어요.
                    </span>
                  </p>
                )}
              </header>

              {empty ? (
                <DayReservationsEmpty />
              ) : (
                <>
                  <p className="flex w-full items-center gap-2 overflow-hidden rounded-[10px] bg-success-bg px-3.5 py-[11px] text-[13px] font-medium leading-normal text-success md:hidden">
                    <Icon
                      src="/icons/info-success.svg"
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                    <span className="min-w-0 flex-1">
                      오늘 예약은 완료 ↔ 노쇼를 이날 23:59까지 서로 바꿀 수 있어요.
                    </span>
                  </p>

                  <div aria-hidden className="h-px w-full bg-border" />

                  {TODAY_RESERVATIONS.map((item, index) => (
                    <Fragment key={item.id}>
                      <div
                        className={
                          mobileView === 'month' && index >= 2 ? 'hidden md:contents' : 'contents'
                        }
                      >
                        {index > 0 ? <div aria-hidden className="h-px w-full bg-border" /> : null}
                        <TodayReservationRow item={item} />
                      </div>
                    </Fragment>
                  ))}
                </>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
