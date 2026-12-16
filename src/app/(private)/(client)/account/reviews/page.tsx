import type { Metadata } from 'next';
import { AccountShell } from '@/components/account/shell';
import { ReviewList } from '@/components/account/review-list';

export const metadata: Metadata = {
  title: '내 리뷰',
  description: '작성한 리뷰를 확인하세요.',
};

export default function AccountReviewsPage() {
  return (
    <AccountShell active="reviews">
      <ReviewList />
    </AccountShell>
  );
}
