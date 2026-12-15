import Image from 'next/image';
import Link from 'next/link';

export type DesignerCardData = {
  id: string;
  name: string;
  studio: string;
  minPriceLabel?: string | null;
};

type DesignerCardProps = {
  designer: DesignerCardData;
};

export function DesignerCard({ designer }: DesignerCardProps) {
  return (
    <article className="relative flex h-full w-full flex-col gap-3 rounded-2xl border border-border bg-surface p-4 lg:p-[18px]">
      <Link
        href={`/designers/${designer.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`${designer.name} 상세 보기`}
      />

      <div className="relative z-10 flex items-center gap-3">
        <Image
          src="/images/avatar.svg"
          alt=""
          width={52}
          height={52}
          className="pointer-events-none size-[52px] shrink-0 lg:size-14"
          unoptimized
        />
        <div className="pointer-events-none min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-foreground lg:text-lg">
            {designer.name}
          </h3>
          <p className="mt-[3px] truncate text-xs text-muted lg:text-sm">{designer.studio}</p>
          {designer.minPriceLabel ? (
            <p className="mt-1 truncate text-xs text-foreground lg:text-sm">
              {designer.minPriceLabel}
            </p>
          ) : null}
        </div>
      </div>

      <div className="pointer-events-none relative z-10 flex gap-1.5" aria-label="대표 시술 사진">
        <div className="aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-lg bg-photo" />
        <div className="aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-lg bg-photo" />
        <div className="aspect-[3/4] min-w-0 flex-1 overflow-hidden rounded-lg bg-photo" />
      </div>
    </article>
  );
}
