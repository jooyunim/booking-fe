import Link from 'next/link';
import { Icon } from '@/components/icon';

export function ReservationEmptyState() {
  return (
    <section
      aria-labelledby="reservations-empty-title"
      className="flex w-full max-w-[560px] flex-col items-center gap-5 overflow-hidden md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
    >
      <span
        className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[36px] bg-chip"
        aria-hidden
      >
        <Icon src="/icons/calendar-32.svg" width={32} height={32} />
      </span>

      <div className="flex w-full flex-col items-center gap-2 overflow-hidden text-center leading-normal">
        <h1 id="reservations-empty-title" className="text-2xl font-bold text-foreground">
          예약 내역이 없어요
        </h1>
        <p className="w-full text-sm font-normal text-muted">
          마음에 드는 디자이너를 찾아 첫 예약을 해보세요.
        </p>
      </div>

      <Link
        href="/designers"
        className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white"
      >
        디자이너 찾아보기
      </Link>
    </section>
  );
}
