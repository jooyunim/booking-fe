import Link from 'next/link';

type MobileBookingBarProps = {
  designerId: string;
};

export function MobileBookingBar({ designerId }: MobileBookingBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border border-border bg-surface px-4 py-3 md:hidden">
      <p className="shrink-0 text-sm font-bold text-foreground">지금 바로 예약하세요.</p>
      <Link
        href={`/reservations/new?designerId=${encodeURIComponent(designerId)}`}
        className="flex min-w-0 flex-1 items-center justify-center rounded-xl bg-accent px-[18px] py-[15px] text-base font-medium text-white"
      >
        예약하기
      </Link>
    </div>
  );
}
