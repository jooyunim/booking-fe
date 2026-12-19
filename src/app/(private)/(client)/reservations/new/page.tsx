import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MobileHeader } from '@/components/notifications/mobile-header';
import { ReservationForm } from '@/components/reservation-new/reservation-form';
import { SiteHeader } from '@/components/site-header';
import {
  fetchDesignerScheduleExceptions,
  fetchDesignerServices,
  fetchDesignerWeeklySchedules,
  formatDesignerStudio,
} from '@/lib/designer/api';
import { fetchDesignerOrNotFound } from '@/lib/designer/fetch-designer-or-not-found';
import {
  BOOKING_RANGE_DAYS,
  buildBookableDays,
  closedWeekdaysHint,
} from '@/lib/reservation/booking-calendar';
import { formatDesignerName } from '@/lib/reservation/format';
import { addDaysYmd, parseYmd, shiftMonth, todayKstYmd } from '@/lib/reservation/kst';

export const metadata: Metadata = {
  title: '예약하기',
  description: '시술과 일시를 선택해 예약하세요.',
};

type NewReservationPageProps = {
  searchParams: Promise<{ designerId?: string; month?: string }>;
};

type YearMonth = { year: number; month: number };

const monthIndex = ({ year, month }: YearMonth): number => year * 12 + month;

const formatMonthParam = ({ year, month }: YearMonth): string =>
  `${String(year)}-${String(month).padStart(2, '0')}`;

/** `?month=YYYY-MM`을 예약 가능 범위의 달로 맞춘다. */
const resolveViewMonth = (param: string | undefined, first: YearMonth, last: YearMonth) => {
  const match = param?.match(/^(\d{4})-(\d{2})$/);
  if (!match) {
    return first;
  }
  const requested = { year: Number(match[1]), month: Number(match[2]) };
  if (monthIndex(requested) < monthIndex(first)) return first;
  if (monthIndex(requested) > monthIndex(last)) return last;
  return requested;
};

export default async function NewReservationPage({ searchParams }: NewReservationPageProps) {
  const params = await searchParams;
  const designerId = params.designerId;
  if (!designerId || !/^\d+$/.test(designerId)) {
    notFound();
  }

  const designer = await fetchDesignerOrNotFound(designerId);
  const today = todayKstYmd();
  const lastDay = addDaysYmd(today, BOOKING_RANGE_DAYS - 1);
  const [services, weeklySchedules, exceptions] = await Promise.all([
    fetchDesignerServices(designerId),
    fetchDesignerWeeklySchedules(designerId),
    fetchDesignerScheduleExceptions(designerId, { from: today, to: lastDay }),
  ]);

  const firstMonth = parseYmd(today);
  const lastMonth = parseYmd(lastDay);
  const viewMonth = resolveViewMonth(params.month, firstMonth, lastMonth);
  const monthHref = (target: YearMonth): string =>
    `/reservations/new?${new URLSearchParams({
      designerId,
      month: formatMonthParam(target),
    }).toString()}`;
  const prevMonth = shiftMonth(viewMonth.year, viewMonth.month, -1);
  const nextMonth = shiftMonth(viewMonth.year, viewMonth.month, 1);

  return (
    <>
      <MobileHeader title="예약하기" />
      <div className="hidden md:block">
        <SiteHeader variant="member" activeHref="/designers" />
      </div>

      <main className="flex w-full flex-1 flex-col items-center p-4 pb-[88px] md:px-0 md:py-8 md:pb-8">
        <h1 className="sr-only">예약하기</h1>
        <ReservationForm
          designer={{
            id: designer.id,
            name: formatDesignerName(designer.nickname),
            studio: formatDesignerStudio(designer),
          }}
          services={services}
          todayYmd={today}
          viewMonth={{ year: viewMonth.year, month: viewMonth.month }}
          bookableDays={buildBookableDays(today, weeklySchedules, exceptions)}
          closedHint={closedWeekdaysHint(weeklySchedules)}
          prevMonthHref={
            monthIndex(prevMonth) >= monthIndex(firstMonth) ? monthHref(prevMonth) : null
          }
          nextMonthHref={
            monthIndex(nextMonth) <= monthIndex(lastMonth) ? monthHref(nextMonth) : null
          }
        />
      </main>
    </>
  );
}
