import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReservationConfirmed } from '@/components/reservation-confirmed/reservation-confirmed';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '예약 완료',
  description: '예약이 완료되었습니다. 예약 내용을 확인해 주세요.',
};

type ReservationConfirmedPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ReservationConfirmedPage({ params }: ReservationConfirmedPageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  return (
    <>
      <SiteHeader variant="member" activeLabel="예약 내역" />

      <main className="flex w-full flex-1 flex-col items-center px-4 py-8 md:px-0 md:py-16">
        <ReservationConfirmed reservationId={id} />
      </main>
    </>
  );
}
