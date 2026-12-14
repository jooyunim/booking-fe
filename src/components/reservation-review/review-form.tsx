import { Icon } from '@/components/icon';

const RESERVATION = {
  designerName: '김소연 디자이너',
  summary: '레이어드컷 · 12월 12일 (토) 15:00',
} as const;

const RATING = {
  value: 4,
  label: '4점 · 좋아요',
} as const;

export function ReviewForm() {
  return (
    <>
      <section
        aria-labelledby="review-heading"
        className="flex w-full max-w-[640px] flex-col gap-5 overflow-hidden md:gap-6 md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
      >
        <h1
          id="review-heading"
          className="sr-only md:not-sr-only md:text-[26px] md:font-bold md:leading-normal md:text-foreground"
        >
          리뷰 쓰기
        </h1>

        <div className="flex w-full items-center gap-3.5 overflow-hidden rounded-[14px] bg-summary p-4">
          <span
            className="size-[52px] shrink-0 overflow-hidden rounded-full bg-photo"
            aria-hidden
          />
          <div className="flex min-w-0 flex-1 flex-col gap-[3px] overflow-hidden leading-normal whitespace-nowrap">
            <p className="truncate text-base font-bold text-foreground">
              {RESERVATION.designerName}
            </p>
            <p className="truncate text-[13px] font-normal text-muted">{RESERVATION.summary}</p>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-3 overflow-hidden py-2">
          <p className="text-[15px] font-medium leading-normal text-foreground">
            시술은 만족스러우셨나요?
          </p>
          <div className="flex items-start gap-2" role="radiogroup" aria-label="별점">
            {Array.from({ length: 5 }, (_, index) => {
              const value = index + 1;
              const filled = value <= RATING.value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={filled && value === RATING.value}
                  aria-label={`${value}점`}
                  className="shrink-0"
                >
                  <Icon
                    src={filled ? '/icons/star-40.svg' : '/icons/star-40-empty.svg'}
                    width={40}
                    height={40}
                  />
                </button>
              );
            })}
          </div>
          <p className="text-sm font-medium leading-normal text-accent">{RATING.label}</p>
        </div>

        <div className="flex w-full flex-col gap-2 overflow-hidden">
          <label
            htmlFor="review-content"
            className="text-sm font-medium leading-normal text-foreground"
          >
            리뷰 내용
          </label>
          <textarea
            id="review-content"
            rows={6}
            maxLength={500}
            placeholder="시술 결과, 상담, 분위기 등 경험을 자유롭게 남겨 주세요."
            defaultValue=""
            className="h-40 w-full resize-none overflow-hidden rounded-[10px] border border-border-soft bg-surface p-3.5 text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint md:h-[180px]"
          />
          <p className="self-end text-xs font-normal leading-normal text-hint">0 / 500</p>
        </div>

        <div className="hidden w-full items-start justify-end gap-2.5 overflow-hidden md:flex">
          <button
            type="button"
            className="flex items-center justify-center overflow-hidden rounded-xl border border-border-soft bg-surface px-9 py-3.5 text-[15px] font-medium leading-normal text-foreground"
          >
            취소
          </button>
          <button
            type="button"
            className="flex items-center justify-center overflow-hidden rounded-xl bg-accent px-11 py-3.5 text-[15px] font-medium leading-normal text-white"
          >
            등록
          </button>
        </div>
      </section>

      <footer className="fixed inset-x-0 bottom-0 z-40 flex w-full items-start border-t border-border bg-surface px-4 py-3 md:hidden">
        <button
          type="button"
          className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-[15px] text-base font-medium leading-normal text-white"
        >
          등록하기
        </button>
      </footer>
    </>
  );
}
