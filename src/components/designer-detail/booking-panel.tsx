import Link from 'next/link';

type BookingPanelProps = {
  designerId: string;
};

export function BookingPanel({ designerId }: BookingPanelProps) {
  return (
    <aside
      aria-label="예약"
      className="hidden w-[340px] shrink-0 flex-col gap-4 rounded-2xl border border-border bg-surface p-6 md:sticky md:top-7 md:flex"
    >
      <p className="w-full text-lg font-bold text-foreground">지금 바로 예약하세요.</p>
      <Link
        href={`/reservations/new?designerId=${encodeURIComponent(designerId)}`}
        className="flex w-full items-center justify-center rounded-xl bg-accent px-5 py-[15px] text-base font-medium text-white"
      >
        예약하기
      </Link>
    </aside>
  );
}
