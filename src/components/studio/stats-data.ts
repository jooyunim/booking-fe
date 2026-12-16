export type MonthlyStatBar = {
  month: string;
  count: number;
  barClassName: string;
  active?: boolean;
};

export type ServiceStatRow = {
  name: string;
  countLabel: string;
  barClassName: string;
};

export const STATS_MONTH_LABEL = '2026년 12월' as const;

export const STATS_SUMMARY = [
  {
    id: 'total',
    label: '총 예약',
    value: '42건',
    valueClassName: 'text-foreground',
  },
  {
    id: 'completed',
    label: '완료',
    value: '35건',
    valueClassName: 'text-success',
  },
  {
    id: 'canceled',
    label: '취소',
    value: '4건',
    valueClassName: 'text-[#8a8a8a]',
  },
  {
    id: 'no_show',
    label: '노쇼',
    value: '3건',
    valueClassName: 'text-danger',
  },
] as const;

export const MONTHLY_RESERVATION_BARS = [
  { month: '7월', count: 28, barClassName: 'h-[73px]' },
  { month: '8월', count: 35, barClassName: 'h-[91px]' },
  { month: '9월', count: 31, barClassName: 'h-[81px]' },
  { month: '10월', count: 39, barClassName: 'h-[101px]' },
  { month: '11월', count: 44, barClassName: 'h-[114px]' },
  {
    month: '12월',
    count: 42,
    barClassName: 'h-[109px]',
    active: true,
  },
] as const satisfies ReadonlyArray<MonthlyStatBar>;

export const SERVICE_RESERVATION_ROWS = [
  { name: '커트', countLabel: '18건', barClassName: 'w-full' },
  { name: '레이어드컷', countLabel: '12건', barClassName: 'w-[67%]' },
  { name: '펌', countLabel: '6건', barClassName: 'w-[33%]' },
  { name: '염색', countLabel: '4건', barClassName: 'w-[22%]' },
  { name: '클리닉', countLabel: '2건', barClassName: 'w-[11%]' },
] as const satisfies ReadonlyArray<ServiceStatRow>;
