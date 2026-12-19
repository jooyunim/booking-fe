// 예약 시각은 BE가 ISO(UTC)로 주고, 화면·날짜 판단은 KST 기준이다 (`be/docs/API_SPEC.md`).
// 브라우저 시간대와 무관하게 KST로 계산하려고 Intl + `Asia/Seoul`을 쓴다.

/** `YYYY-MM-DD` (KST 달력 날짜) */
type Ymd = string;

type YmdParts = { year: number; month: number; day: number };

const KST_TIME_ZONE = 'Asia/Seoul';

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'] as const;

const kstPartsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: KST_TIME_ZONE,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
});

const readPart = (parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): number =>
  Number(parts.find((part) => part.type === type)?.value ?? '0');

const getKstParts = (date: Date): YmdParts & { hour: number; minute: number } => {
  const parts = kstPartsFormatter.formatToParts(date);
  return {
    year: readPart(parts, 'year'),
    month: readPart(parts, 'month'),
    day: readPart(parts, 'day'),
    hour: readPart(parts, 'hour'),
    minute: readPart(parts, 'minute'),
  };
};

const pad2 = (value: number): string => String(value).padStart(2, '0');

const toYmd = ({ year, month, day }: YmdParts): Ymd =>
  `${String(year)}-${pad2(month)}-${pad2(day)}`;

const parseYmd = (ymd: Ymd): YmdParts => {
  const [year = 0, month = 0, day = 0] = ymd.split('-').map(Number);
  return { year, month, day };
};

/** ISO 시각이 속한 KST 날짜 */
const kstYmdOf = (iso: string | Date): Ymd => toYmd(getKstParts(new Date(iso)));

const todayKstYmd = (): Ymd => kstYmdOf(new Date());

/** KST `HH:mm` */
const kstTimeOf = (iso: string): string => {
  const { hour, minute } = getKstParts(new Date(iso));
  return `${pad2(hour)}:${pad2(minute)}`;
};

/** 달력 날짜 연산은 시간대와 무관하므로 UTC 자정으로 계산한다. */
const ymdToUtcDate = (ymd: Ymd): Date => {
  const { year, month, day } = parseYmd(ymd);
  return new Date(Date.UTC(year, month - 1, day));
};

const addDaysYmd = (ymd: Ymd, days: number): Ymd => {
  const date = ymdToUtcDate(ymd);
  date.setUTCDate(date.getUTCDate() + days);
  return toYmd({
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  });
};

/** 0=일 … 6=토 */
const weekdayOfYmd = (ymd: Ymd): number => ymdToUtcDate(ymd).getUTCDay();

const weekdayLabelOfYmd = (ymd: Ymd): string => WEEKDAY_LABELS[weekdayOfYmd(ymd)] ?? '';

const daysInMonth = (year: number, month: number): number =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

/** 해당 달을 일요일 시작 주 단위로 나눈다. 달 밖 칸은 null. */
const buildMonthWeeks = (year: number, month: number): (Ymd | null)[][] => {
  const firstWeekday = weekdayOfYmd(toYmd({ year, month, day: 1 }));
  const cells: (Ymd | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= daysInMonth(year, month); day += 1) {
    cells.push(toYmd({ year, month, day }));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  const weeks: (Ymd | null)[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }
  return weeks;
};

/** ymd가 속한 주(일~토)의 날짜 7개 */
const weekOfYmd = (ymd: Ymd): Ymd[] => {
  const sunday = addDaysYmd(ymd, -weekdayOfYmd(ymd));
  return Array.from({ length: 7 }, (_, index) => addDaysYmd(sunday, index));
};

const shiftMonth = (
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } => {
  const index = year * 12 + (month - 1) + delta;
  return { year: Math.floor(index / 12), month: (index % 12) + 1 };
};

export {
  WEEKDAY_LABELS,
  kstYmdOf,
  todayKstYmd,
  kstTimeOf,
  parseYmd,
  toYmd,
  addDaysYmd,
  weekdayOfYmd,
  weekdayLabelOfYmd,
  buildMonthWeeks,
  weekOfYmd,
  shiftMonth,
};
export type { Ymd, YmdParts };
