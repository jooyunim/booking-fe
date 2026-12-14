type BottomCtaProps = {
  priceLabel: string;
};

export function BottomCta({ priceLabel }: BottomCtaProps) {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-40 flex w-full items-center gap-4 border-t border-border bg-surface px-4 py-3 md:hidden">
      <div className="flex shrink-0 flex-col items-start gap-0.5 overflow-hidden whitespace-nowrap">
        <p className="text-xs font-normal leading-normal text-muted">결제 금액</p>
        <p className="text-lg font-bold leading-normal text-foreground">{priceLabel}</p>
      </div>
      <button
        type="button"
        className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-[15px] text-base font-medium leading-normal text-white"
      >
        예약하기
      </button>
    </footer>
  );
}
