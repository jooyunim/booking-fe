import type { Metadata } from 'next';
import { ReviewsPanel } from '@/components/studio/reviews-panel';
import { StudioShell } from '@/components/studio/shell';

type StudioReviewsPageProps = {
  searchParams: Promise<{ empty?: string }>;
};

export const metadata: Metadata = {
  title: '리뷰 확인',
  description: '고객이 남긴 리뷰를 확인하세요.',
};

export default async function StudioReviewsPage({ searchParams }: StudioReviewsPageProps) {
  const params = await searchParams;
  const empty = params.empty === '1';

  return (
    <StudioShell active="reviews" mobileTab="reviews">
      <ReviewsPanel empty={empty} />
    </StudioShell>
  );
}
