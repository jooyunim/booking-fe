import type { Metadata } from 'next';
import { MobileHeader } from '@/components/notifications/mobile-header';
import { ReviewForm } from '@/components/reservation-review/review-form';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: '리뷰 쓰기',
  description: '시술 리뷰를 작성하세요.',
};

export default function ReservationReviewPage() {
  return (
    <>
      <MobileHeader title="리뷰 쓰기" />
      <div className="hidden md:block">
        <SiteHeader variant="member" activeHref="/reservations" />
      </div>

      <main className="flex w-full flex-1 flex-col items-center p-4 pb-[88px] md:px-0 md:py-10 md:pb-10">
        <ReviewForm />
      </main>
    </>
  );
}
