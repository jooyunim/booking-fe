import type { Metadata } from 'next';
import { ReservationList } from '@/components/reservation-list/reservation-list';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '예약 내역',
  description: '예약 내역을 확인하고 관리하세요.',
};

type ReservationsPageProps = {
  searchParams: Promise<{ status?: string; open?: string; cancel?: string }>;
};

export default async function ReservationsPage({ searchParams }: ReservationsPageProps) {
  const params = await searchParams;

  return (
    <>
      <SiteHeader variant="member" activeHref="/reservations" />

      <main className="flex w-full flex-1 flex-col items-center p-4 md:px-0 md:py-10">
        <section
          aria-label="예약 내역"
          className="flex w-full max-w-[960px] flex-col gap-3.5 md:gap-5"
        >
          <h1 className="sr-only md:not-sr-only md:text-[28px] md:font-bold md:leading-normal md:text-foreground">
            예약 내역
          </h1>

          <ReservationList status={params.status} openId={params.open} cancelId={params.cancel} />
        </section>
      </main>
    </>
  );
}
