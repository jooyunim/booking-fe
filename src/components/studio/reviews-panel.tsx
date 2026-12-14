import { Fragment } from 'react';
import { Icon } from '@/components/icon';
import {
  REVIEW_SUMMARY,
  STUDIO_REVIEWS,
  type StudioReviewItem,
} from '@/components/studio/reviews-data';

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex shrink-0 items-start gap-[3px] overflow-hidden" aria-label={`${rating}점`}>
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

function ReviewSummary({ variant }: { variant: 'mobile' | 'desktop' }) {
  const isMobile = variant === 'mobile';
  const cardClass = isMobile
    ? 'flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-xl border border-border bg-surface p-[14px]'
    : 'flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-xl bg-summary p-[18px]';
  const valueClass = isMobile
    ? 'text-[18px] font-bold leading-normal text-foreground'
    : 'text-[22px] font-bold leading-normal text-foreground';

  return (
    <div className="flex w-full items-start gap-3 overflow-hidden">
      <div className={cardClass}>
        <p className="text-xs font-normal leading-normal text-muted">평균 평점</p>
        <div className="flex items-center gap-1.5 overflow-hidden">
          <p className={valueClass}>{REVIEW_SUMMARY.averageRating}</p>
          <Icon src="/icons/star.svg" width={16} height={16} />
        </div>
      </div>

      <div className={cardClass}>
        <p className="text-xs font-normal leading-normal text-muted">전체 리뷰</p>
        <p className={valueClass}>{REVIEW_SUMMARY.totalCountLabel}</p>
      </div>

      <div className={cardClass}>
        <p className="text-xs font-normal leading-normal text-muted">이번 달</p>
        <p className={valueClass}>{REVIEW_SUMMARY.monthCountLabel}</p>
      </div>
    </div>
  );
}

function ReviewRow({
  review,
  variant,
}: {
  review: StudioReviewItem;
  variant: 'mobile' | 'desktop';
}) {
  const content = (
    <>
      <div className="flex w-full items-center gap-3 overflow-hidden">
        <span className="size-10 shrink-0 rounded-full bg-photo" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 overflow-hidden">
          <h3 className="truncate text-[15px] font-bold leading-normal text-foreground">
            {review.nickname}
          </h3>
          <p className="truncate text-xs font-normal leading-normal text-muted">
            {review.serviceDate}
          </p>
        </div>
        <StarRow rating={review.rating} />
      </div>

      <p className="w-full text-sm font-normal leading-[1.5] text-foreground">{review.content}</p>

      <p className="text-xs font-normal leading-normal text-hint">{review.relativeTime}</p>
    </>
  );

  if (variant === 'mobile') {
    return (
      <article className="flex w-full flex-col gap-2.5 overflow-hidden rounded-[14px] border border-border bg-surface p-4">
        {content}
      </article>
    );
  }

  return (
    <article className="flex w-full flex-col gap-2.5 overflow-hidden py-[18px]">{content}</article>
  );
}

function ReviewsEmptyState() {
  return (
    <div className="flex w-full flex-col items-center gap-3 overflow-hidden py-14">
      <span
        className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[32px] bg-chip"
        aria-hidden
      >
        <Icon src="/icons/message-empty.svg" width={28} height={28} />
      </span>
      <p className="text-[17px] font-bold leading-normal text-foreground">
        아직 받은 리뷰가 없어요
      </p>
      <p className="text-[13px] font-normal leading-normal text-muted">
        시술이 완료되면 고객이 리뷰를 남길 수 있어요.
      </p>
    </div>
  );
}

type ReviewsPanelProps = {
  empty?: boolean;
};

export function ReviewsPanel({ empty = false }: ReviewsPanelProps) {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col overflow-hidden">
      <section
        aria-labelledby="studio-reviews-heading-mobile"
        className="flex w-full flex-col gap-3.5 overflow-hidden md:hidden"
      >
        {empty ? (
          <div className="w-full overflow-hidden rounded-2xl border border-border bg-surface p-2">
            <ReviewsEmptyState />
          </div>
        ) : (
          <>
            <ReviewSummary variant="mobile" />
            <ul className="flex w-full flex-col gap-3 overflow-hidden">
              {STUDIO_REVIEWS.map((review) => (
                <li key={review.id}>
                  <ReviewRow review={review} variant="mobile" />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section
        aria-labelledby="studio-reviews-heading"
        className="hidden w-full min-w-0 flex-1 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6 md:flex"
      >
        <header className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h1
            id="studio-reviews-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            리뷰 확인
          </h1>
          <p className="text-[13px] font-normal leading-normal text-muted">
            고객이 남긴 리뷰예요. (읽기 전용)
          </p>
        </header>

        {empty ? (
          <ReviewsEmptyState />
        ) : (
          <>
            <ReviewSummary variant="desktop" />

            <div className="flex w-full flex-col overflow-hidden">
              {STUDIO_REVIEWS.map((review, index) => (
                <Fragment key={review.id}>
                  {index > 0 ? <div aria-hidden className="h-px w-full bg-border" /> : null}
                  <ReviewRow review={review} variant="desktop" />
                </Fragment>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
