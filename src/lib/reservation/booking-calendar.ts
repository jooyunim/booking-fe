import { addDaysYmd, weekdayOfYmd, WEEKDAY_LABELS, type Ymd } from '@/lib/reservation/kst';
import type { ScheduleException, WeeklySchedule } from '@/lib/designer/schema';

/** 고객 예약 가능 범위: D+0 ~ D+55 (BE `BOOKING_RANGE_DAYS`) */
const BOOKING_RANGE_DAYS = 56;

/** 그날 영업시간. 휴무면 null */
type DayHours = { startTime: string; endTime: string } | null;

/** 예외일(휴무·단축 영업)이 주간 영업시간보다 우선한다 (BE 슬롯 계산과 같은 규칙). */
const resolveDayHours = (
  ymd: Ymd,
  weeklySchedules: readonly WeeklySchedule[],
  exceptions: readonly ScheduleException[],
): DayHours => {
  const exception = exceptions.find((item) => item.date === ymd);
  if (exception) {
    if (exception.type === 'CLOSED' || !exception.startTime || !exception.endTime) {
      return null;
    }
    return { startTime: exception.startTime, endTime: exception.endTime };
  }
  const weekly = weeklySchedules.find((item) => item.weekday === weekdayOfYmd(ymd));
  return weekly ? { startTime: weekly.startTime, endTime: weekly.endTime } : null;
};

/** 예약 가능 범위 안 날짜별 영업시간 */
const buildBookableDays = (
  today: Ymd,
  weeklySchedules: readonly WeeklySchedule[],
  exceptions: readonly ScheduleException[],
): Record<Ymd, DayHours> => {
  const days: Record<Ymd, DayHours> = {};
  for (let offset = 0; offset < BOOKING_RANGE_DAYS; offset += 1) {
    const ymd = addDaysYmd(today, offset);
    days[ymd] = resolveDayHours(ymd, weeklySchedules, exceptions);
  }
  return days;
};

/** `일·월요일 휴무` (주간 영업이 없는 요일). 모두 영업이거나 모두 휴무면 undefined */
const closedWeekdaysHint = (weeklySchedules: readonly WeeklySchedule[]): string | undefined => {
  const open = new Set(weeklySchedules.map((item) => item.weekday));
  if (open.size === 0) {
    return undefined;
  }
  const closed = WEEKDAY_LABELS.filter((_, weekday) => !open.has(weekday));
  return closed.length > 0 ? `${closed.join('·')}요일 휴무` : undefined;
};

export { BOOKING_RANGE_DAYS, resolveDayHours, buildBookableDays, closedWeekdaysHint };
export type { DayHours };
