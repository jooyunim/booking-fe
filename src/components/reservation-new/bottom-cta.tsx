type BottomCtaProps = {
  priceLabel: string;
  submitting: boolean;
  error?: string;
};

export function BottomCta({ priceLabel, submitting, error }: BottomCtaProps) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 flex w-full flex-col gap-2 border-t border-border bg-surface px-4 py-3 md:hidden">
      {error ? (
        <p role="alert" className="w-full text-[13px] font-medium leading-normal text-danger">
          {error}
        </p>
      ) : null}
      <div className="flex w-full items-center gap-4">
        <div className="flex shrink-0 flex-col items-start gap-0.5 overflow-hidden whitespace-nowrap">
          <p className="text-xs font-normal leading-normal text-muted">결제 금액</p>
          <p className="text-lg font-bold leading-normal text-foreground">{priceLabel}</p>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-[15px] text-base font-medium leading-normal text-white disabled:opacity-60"
        >
          {submitting ? '예약 중…' : '예약하기'}
        </button>
      </div>
    </footer>
  );
}
