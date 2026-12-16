import Link from 'next/link';
import { Icon } from '@/components/icon';

type ReviewItem = {
  id: string;
  designerName: string;
  serviceSummary: string;
  rating: number;
  content: string;
  relativeTime: string;
};

const REVIEWS: readonly ReviewItem[] = [];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex shrink-0 items-start gap-[3px]" aria-label={`${rating}점`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <Icon
            key={index}
            src={filled ? '/icons/star.svg' : '/icons/star-empty.svg'}
            width={16}
            height={16}
          />
        );
      })}
    </div>
  );
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="flex w-full flex-col gap-3 overflow-hidden rounded-[14px] border border-border bg-surface p-[18px] md:p-6">
      <div className="flex w-full items-center gap-3 overflow-hidden">
        <span className="size-11 shrink-0 overflow-hidden rounded-full bg-photo" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 overflow-hidden leading-normal whitespace-nowrap">
          <h2 className="truncate text-[15px] font-bold text-foreground">{review.designerName}</h2>
          <p className="truncate text-xs font-normal text-muted">{review.serviceSummary}</p>
        </div>
        <StarRating rating={review.rating} />
      </div>

      <p className="w-full text-sm font-normal leading-[1.5] text-foreground">{review.content}</p>

      <div className="flex w-full items-center justify-between overflow-hidden">
        <p className="shrink-0 text-xs font-normal leading-normal text-hint">
          {review.relativeTime}
        </p>
        <div className="flex shrink-0 items-start gap-2">
          <button
            type="button"
            className="flex items-center justify-center overflow-hidden rounded-lg border border-border-soft bg-surface px-4 py-2 text-[13px] font-medium leading-normal text-foreground"
          >
            수정
          </button>
          <button
            type="button"
            className="flex items-center justify-center overflow-hidden rounded-lg border border-danger-border bg-surface px-4 py-2 text-[13px] font-medium leading-normal text-danger"
          >
            삭제
          </button>
        </div>
      </div>
    </article>
  );
}

function ReviewEmptyState() {
  return (
    <div className="flex w-full flex-col items-center gap-[14px] overflow-hidden rounded-2xl border border-border bg-surface py-12 md:border-0 md:bg-transparent md:py-16">
      <span
        className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[32px] bg-chip"
        aria-hidden
      >
        <Icon src="/icons/message-empty.svg" width={28} height={28} />
      </span>
      <p className="text-lg font-bold leading-normal text-foreground">작성한 리뷰가 없어요</p>
      <p className="text-sm font-normal leading-normal text-muted">
        시술을 받은 뒤 리뷰를 남겨 보세요.
      </p>
      <Link
        href="/reservations"
        className="flex items-center justify-center overflow-hidden rounded-xl bg-accent px-7 py-3.5 text-[15px] font-medium leading-normal text-white"
      >
        예약 내역 보기
      </Link>
    </div>
  );
}

export function ReviewList() {
  const hasReviews = REVIEWS.length > 0;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="flex w-full min-w-0 flex-1 flex-col gap-4 overflow-hidden md:gap-6 md:rounded-2xl md:border md:border-border md:bg-surface md:p-8"
    >
      <h1
        id="reviews-heading"
        className="text-lg font-bold leading-normal text-foreground md:text-[22px]"
      >
        {hasReviews ? `내 리뷰 ${REVIEWS.length}` : '내 리뷰'}
      </h1>

      {hasReviews ? (
        <ul className="flex w-full flex-col gap-4 md:gap-6">
          {REVIEWS.map((review) => (
            <li key={review.id} className="w-full">
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      ) : (
        <ReviewEmptyState />
      )}
    </section>
  );
}
