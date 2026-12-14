import Link from 'next/link';
import { Icon } from '@/components/icon';

export function ServicesEmptyState() {
  return (
    <div className="flex w-full flex-col items-center gap-3.5 overflow-hidden px-6 py-14 md:py-[88px]">
      <span
        className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[36px] bg-chip"
        aria-hidden
      >
        <Icon src="/icons/scissors-32.svg" width={32} height={32} />
      </span>

      <p className="text-[18px] font-bold leading-normal text-foreground md:text-xl">
        등록된 시술이 없어요
      </p>

      <p className="text-center text-sm font-normal leading-[1.55] text-muted">
        시술을 등록하면 고객이 예약할 수 있어요.
        <br />
        시술명, 소요 시간, 가격만 입력하면 돼요.
      </p>

      <Link
        href="/studio/services/new"
        className="flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-accent px-7 py-3.5 text-[15px] font-medium leading-normal text-white"
      >
        <Icon src="/icons/plus-white.svg" width={16} height={16} />첫 시술 등록하기
      </Link>

      <div className="flex w-full items-start gap-2 overflow-hidden rounded-[10px] bg-summary px-3.5 py-2.5 md:w-auto md:items-center">
        <Icon src="/icons/info-15.svg" width={15} height={15} className="mt-0.5 shrink-0 md:mt-0" />
        <p className="min-w-0 flex-1 text-xs font-normal leading-normal text-muted">
          시술이 없으면 내 프로필에서 예약하기를 눌러도 선택할 시술이 없어요.
        </p>
      </div>
    </div>
  );
}
