import { Icon } from '@/components/icon';

export type ReviewDistributionItem = {
  score: number;
  count: number;
  barClassName: string;
};

export type DesignerReviewItem = {
  id: string;
  nickname: string;
  rating: number;
  service: string;
  date: string;
  content: string;
  photoCount: number;
};

type ReviewSectionProps = {
  totalCount: number;
  averageRating: string;
  distribution: readonly ReviewDistributionItem[];
  reviews: readonly DesignerReviewItem[];
};

const FILTERS = [
  { label: '전체', active: true, mobile: true },
  { label: '사진 리뷰', active: false, mobile: true },
  { label: '레이어드컷', active: false, mobile: false },
  { label: '펌', active: false, mobile: false },
] as const;

function StarRow({ rating, size }: { rating: number; size: number }) {
  return (
    <div className="flex items-start gap-0.5" aria-label={`${rating}점`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <Icon
            key={index}
            src={filled ? '/icons/star.svg' : '/icons/star-empty.svg'}
            width={size}
            height={size}
          />
        );
      })}
    </div>
  );
}

function ReviewSummary({
  averageRating,
  totalCount,
  distribution,
}: {
  averageRating: string;
  totalCount: number;
  distribution: readonly ReviewDistributionItem[];
}) {
  return (
    <div className="flex w-full flex-col items-center gap-4 md:flex-row md:gap-10">
      <div className="flex shrink-0 flex-col items-center gap-1.5">
        <p className="text-[36px] font-bold leading-none text-foreground md:text-[44px]">
          {averageRating}
        </p>
        <StarRow rating={5} size={18} />
        <p className="text-xs text-muted">리뷰 {totalCount}개</p>
      </div>

      <ul className="flex w-full min-w-0 flex-1 flex-col gap-2" aria-label="별점 분포">
        {distribution.map((item) => (
          <li key={item.score} className="flex items-center gap-2.5">
            <span className="w-[26px] shrink-0 text-xs font-medium text-muted">{item.score}점</span>
            <div className="relative h-2.5 min-w-0 flex-1 overflow-hidden rounded-[5px] bg-chip md:max-w-[320px]">
              <div
                className={`absolute inset-y-0 left-0 rounded-[5px] bg-accent ${item.barClassName}`}
                aria-hidden
              />
            </div>
            <span className="shrink-0 text-xs text-muted">{item.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReviewFilters() {
  return (
    <div className="flex w-full items-center gap-2">
      <ul className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto" aria-label="리뷰 필터">
        {FILTERS.map((filter) => (
          <li
            key={filter.label}
            className={filter.mobile ? 'shrink-0' : 'hidden shrink-0 md:block'}
          >
            <button
              type="button"
              aria-pressed={filter.active}
              className={
                filter.active
                  ? 'rounded-[18px] bg-accent px-3.5 py-[7px] text-[13px] font-medium text-white'
                  : 'rounded-[18px] border border-border-soft bg-surface px-3.5 py-[7px] text-[13px] font-normal text-foreground'
              }
            >
              {filter.label}
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border-soft bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground"
      >
        최신순
        <Icon src="/icons/chevron-down-muted.svg" width={12} height={12} />
      </button>
    </div>
  );
}

function ReviewListItem({ review }: { review: DesignerReviewItem }) {
  return (
    <article className="flex w-full flex-col gap-2.5 py-1">
      <div className="flex w-full items-center gap-2.5">
        <span className="size-9 shrink-0 rounded-full bg-photo" aria-hidden />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-foreground">{review.nickname}</h3>
            <StarRow rating={review.rating} size={12} />
          </div>
          <p className="text-xs text-muted">
            {review.service}
            {'  ·  '}
            {review.date}
          </p>
        </div>
      </div>

      <p className="text-sm leading-normal text-foreground">{review.content}</p>

      {review.photoCount > 0 ? (
        <ul className="flex gap-2" aria-label="리뷰 사진">
          {Array.from({ length: review.photoCount }, (_, index) => (
            <li key={index} className="size-[72px] shrink-0 rounded-lg bg-photo" aria-hidden />
          ))}
        </ul>
      ) : null}
    </article>
  );
}

export function ReviewSection({
  totalCount,
  averageRating,
  distribution,
  reviews,
}: ReviewSectionProps) {
  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <section
        aria-labelledby="review-section-heading"
        className="flex w-full flex-col gap-[18px] rounded-2xl border border-border bg-surface p-[18px] md:p-6"
      >
        <header className="flex w-full items-center">
          <div className="flex items-center gap-2">
            <h2 id="review-section-heading" className="text-lg font-bold text-foreground">
              리뷰
            </h2>
            <span className="text-[13px] text-muted">{totalCount}개</span>
          </div>
        </header>

        <ReviewSummary
          averageRating={averageRating}
          totalCount={totalCount}
          distribution={distribution}
        />

        <div className="h-px w-full bg-border" aria-hidden />

        <ReviewFilters />

        <ul className="flex w-full flex-col">
          {reviews.map((review, index) => (
            <li key={review.id} className="flex flex-col">
              {index > 0 ? <div className="h-px w-full bg-border" aria-hidden /> : null}
              <ReviewListItem review={review} />
            </li>
          ))}
        </ul>
      </section>

      <button
        type="button"
        className="flex w-full items-center justify-center rounded-[10px] border border-border-soft bg-surface px-[18px] py-[13px] text-sm font-medium text-foreground"
      >
        리뷰 더 보기
      </button>
    </div>
  );
}
