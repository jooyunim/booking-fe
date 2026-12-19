import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ReservationsPanel,
  type ReservationsMobileView,
} from '@/components/studio/reservations-panel';
import { StudioShell } from '@/components/studio/shell';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerWeeklySchedules } from '@/lib/designer/api';
import type { WeeklySchedule } from '@/lib/designer/schema';
import { todayKstYmd } from '@/lib/reservation/kst';

type StudioReservationsPageProps = {
  searchParams: Promise<{ date?: string; view?: string; cancel?: string }>;
};

function resolveMobileView(value: string | undefined): ReservationsMobileView {
  return value === 'month' ? 'month' : 'week';
}

/** 달력에 있는 `YYYY-MM-DD`만 받고, 아니면 오늘(KST) */
function resolveDate(value: string | undefined, today: string): string {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return today;
  }
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : today;
}

/** 휴무 표시용. 공개 API라 활동 중지 중이면 404가 나므로, 실패하면 휴무 표시 없이 보여 준다. */
async function loadClosedWeekdays(designerId: string): Promise<number[]> {
  let schedules: WeeklySchedule[];
  try {
    schedules = await fetchDesignerWeeklySchedules(designerId);
  } catch {
    return [];
  }
  if (schedules.length === 0) {
    return [];
  }
  const open = new Set(schedules.map((item) => item.weekday));
  return [0, 1, 2, 3, 4, 5, 6].filter((weekday) => !open.has(weekday));
}

export const metadata: Metadata = {
  title: '예약 관리',
  description: '오늘 예약을 확인하고 상태를 관리하세요.',
};

export default async function StudioReservationsPage({
  searchParams,
}: StudioReservationsPageProps) {
  const params = await searchParams;
  const session = await getSession();
  const designerId = session?.designer?.id;
  const today = todayKstYmd();

  if (!designerId) {
    return (
      <StudioShell active="reservations" mobileTab="reservations">
        <section className="flex w-full flex-col items-center gap-3 px-4 py-16 text-center">
          <h1 className="text-lg font-bold text-foreground">예약 관리</h1>
          <p className="text-sm text-muted">디자이너 프로필을 등록하면 예약을 받을 수 있어요.</p>
          <Link href="/studio/profile" className="text-sm font-medium text-brand underline">
            프로필 등록하기
          </Link>
        </section>
      </StudioShell>
    );
  }

  return (
    <StudioShell active="reservations" mobileTab="reservations">
      <ReservationsPanel
        designerId={designerId}
        todayYmd={today}
        selectedDate={resolveDate(params.date, today)}
        mobileView={resolveMobileView(params.view)}
        closedWeekdays={await loadClosedWeekdays(designerId)}
        cancelId={params.cancel}
      />
    </StudioShell>
  );
}
