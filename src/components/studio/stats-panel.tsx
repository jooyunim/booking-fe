import { Icon } from '@/components/icon';
import {
  MONTHLY_RESERVATION_BARS,
  SERVICE_RESERVATION_ROWS,
  STATS_MONTH_LABEL,
  STATS_SUMMARY,
} from '@/components/studio/stats-data';

function MonthSummaryCard() {
  return (
    <section
      aria-labelledby="studio-stats-month-heading"
      className="flex w-full flex-col gap-3.5 overflow-hidden rounded-2xl border border-border bg-surface p-4 md:p-[22px]"
    >
      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex items-center gap-3 overflow-hidden">
          <button type="button" aria-label="이전 달" className="shrink-0">
            <Icon src="/icons/chevron-left-20.svg" width={22} height={22} />
          </button>
          <h2
            id="studio-stats-month-heading"
            className="text-[18px] font-bold leading-normal text-foreground md:text-xl"
          >
            {STATS_MONTH_LABEL}
          </h2>
          <button type="button" aria-label="다음 달" className="shrink-0">
            <Icon src="/icons/chevron-right.svg" width={22} height={22} />
          </button>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border-soft bg-surface px-3.5 py-2 text-[13px] font-medium leading-normal text-foreground"
        >
          이번 달
        </button>
      </div>

      <div className="flex w-full items-start gap-2.5 overflow-hidden">
        {STATS_SUMMARY.map((item) => (
          <div
            key={item.id}
            className="flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-xl bg-summary p-3 md:p-[18px]"
          >
            <p className="text-xs font-normal leading-normal text-muted">{item.label}</p>
            <p
              className={`text-[18px] font-bold leading-normal md:text-2xl ${item.valueClassName}`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function MonthlyChartCard() {
  return (
    <section
      aria-labelledby="studio-stats-monthly-chart-heading"
      className="flex w-full min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-[18px] md:flex-1 md:p-6"
    >
      <header className="flex w-full flex-col gap-[3px] overflow-hidden">
        <h2
          id="studio-stats-monthly-chart-heading"
          className="text-base font-bold leading-normal text-foreground"
        >
          월별 예약 건수
        </h2>
        <p className="text-[13px] font-normal leading-normal text-muted">최근 6개월</p>
      </header>

      <div
        className="flex h-[200px] w-full items-end justify-center gap-3.5 overflow-hidden md:gap-5"
        role="img"
        aria-label="최근 6개월 월별 예약 건수 막대 그래프"
      >
        {MONTHLY_RESERVATION_BARS.map((item) => {
          const active = 'active' in item && item.active;

          return (
            <div
              key={item.month}
              className="flex h-[200px] w-10 shrink-0 flex-col items-center justify-end gap-1.5 overflow-hidden md:w-14"
            >
              <p
                className={`text-[13px] leading-normal ${
                  active ? 'font-bold text-foreground' : 'font-medium text-muted'
                }`}
              >
                {item.count}
              </p>
              <div
                aria-hidden
                className={`w-[26px] shrink-0 rounded-md md:w-9 ${item.barClassName} ${
                  active ? 'bg-accent' : 'bg-[#e5d8ca]'
                }`}
              />
              <p
                className={`text-xs leading-normal ${
                  active ? 'font-bold text-foreground' : 'font-normal text-muted'
                }`}
              >
                {item.month}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ServiceBreakdownCard() {
  return (
    <section
      aria-labelledby="studio-stats-service-heading"
      className="flex w-full min-w-0 flex-col gap-[18px] overflow-hidden rounded-2xl border border-border bg-surface p-[18px] md:flex-1 md:p-6"
    >
      <header className="flex w-full flex-col gap-[3px] overflow-hidden">
        <h2
          id="studio-stats-service-heading"
          className="text-base font-bold leading-normal text-foreground"
        >
          시술별 예약 건수
        </h2>
        <p className="text-[13px] font-normal leading-normal text-muted">12월 · 총 42건</p>
      </header>

      <ul className="flex w-full flex-col gap-[18px] overflow-hidden">
        {SERVICE_RESERVATION_ROWS.map((row) => (
          <li key={row.name} className="flex w-full items-center gap-3 overflow-hidden">
            <p className="w-[76px] shrink-0 text-sm font-medium leading-normal text-foreground md:w-[90px]">
              {row.name}
            </p>
            <div className="relative h-3.5 min-w-0 flex-1 overflow-hidden rounded-[7px] bg-chip">
              <div
                aria-hidden
                className={`absolute inset-y-0 left-0 rounded-[7px] bg-accent ${row.barClassName}`}
              />
            </div>
            <p className="shrink-0 text-sm font-bold leading-normal text-foreground">
              {row.countLabel}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function StatsPanel() {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 overflow-hidden md:gap-5">
      <h1 className="sr-only">통계</h1>
      <MonthSummaryCard />
      <div className="flex w-full flex-col items-start gap-5 overflow-hidden md:flex-row">
        <MonthlyChartCard />
        <ServiceBreakdownCard />
      </div>
    </div>
  );
}
