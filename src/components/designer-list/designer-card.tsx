import Image from 'next/image';
import { Icon } from '@/components/icon';

export type DesignerCardData = {
  name: string;
  studio: string;
  tags: readonly string[];
  ratingSummary: string;
  extraPhotoCount?: number;
};

type DesignerCardProps = {
  designer: DesignerCardData;
};

export function DesignerCard({ designer }: DesignerCardProps) {
  return (
    <article className="w-full rounded-2xl border border-border bg-surface p-4 md:flex md:items-center md:gap-[22px] md:p-[18px]">
      <MobileLayout designer={designer} />
      <DesktopLayout designer={designer} />
    </article>
  );
}

function MobileLayout({ designer }: DesignerCardProps) {
  const extra = designer.extraPhotoCount ?? 0;

  return (
    <div className="flex flex-col gap-3 md:hidden">
      <div className="flex items-center gap-3">
        <Image
          src="/images/avatar.svg"
          alt=""
          width={52}
          height={52}
          className="size-[52px] shrink-0"
          unoptimized
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-base font-bold text-foreground">{designer.name}</h3>
            <span
              className="flex size-[18px] shrink-0 items-center justify-center rounded-[9px] bg-accent"
              aria-label="인증됨"
            >
              <Icon src="/icons/check.svg" width={12} height={12} />
            </span>
          </div>
          <p className="mt-[3px] truncate text-xs text-muted">{designer.studio}</p>
        </div>
        <button type="button" aria-label="찜하기" className="shrink-0">
          <Icon src="/icons/heart.svg" width={23} height={23} />
        </button>
      </div>

      <div className="flex gap-1.5" aria-label="대표 시술 사진">
        <div className="h-[150px] min-w-0 flex-1 rounded-lg bg-photo" />
        <div className="flex h-[150px] w-[100px] shrink-0 flex-col gap-1.5">
          <div className="h-[72px] w-full rounded-lg bg-photo" />
          <div className="flex h-[72px] w-full items-center justify-center rounded-lg bg-photo">
            {extra > 0 ? <span className="text-xs font-medium text-white">+{extra}</span> : null}
          </div>
        </div>
      </div>

      <ul className="flex flex-wrap gap-1.5">
        {designer.tags.map((tag) => (
          <li key={tag} className="rounded-2xl bg-chip px-3.5 py-1.5 text-sm text-foreground">
            {tag}
          </li>
        ))}
      </ul>

      <p className="flex items-center gap-[5px] text-[13px] font-medium text-foreground">
        <Icon src="/icons/star.svg" width={14} height={14} />
        <span>{designer.ratingSummary}</span>
      </p>

      <button
        type="button"
        className="w-full rounded-xl bg-accent px-7 py-3 text-[15px] font-medium text-white"
      >
        상세 보기
      </button>
    </div>
  );
}

function DesktopLayout({ designer }: DesignerCardProps) {
  return (
    <div className="hidden w-full items-center gap-[22px] md:flex">
      <Image
        src="/images/avatar.svg"
        alt=""
        width={140}
        height={140}
        className="shrink-0"
        unoptimized
      />

      <div className="flex w-[250px] shrink-0 flex-col gap-[9px]">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-bold text-foreground">{designer.name}</h3>
          <span
            className="flex size-[18px] items-center justify-center rounded-[9px] bg-accent"
            aria-label="인증됨"
          >
            <Icon src="/icons/check.svg" width={12} height={12} />
          </span>
        </div>
        <p className="text-[15px] text-muted">{designer.studio}</p>
        <ul className="flex gap-1.5">
          {designer.tags.map((tag) => (
            <li key={tag} className="rounded-2xl bg-chip px-3.5 py-1.5 text-sm text-foreground">
              {tag}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-[5px] text-sm font-medium text-foreground">
          <Icon src="/icons/star.svg" width={15} height={15} />
          <span>{designer.ratingSummary}</span>
        </p>
      </div>

      <div className="h-[140px] w-px shrink-0 bg-border" aria-hidden />

      <div className="flex min-w-0 flex-1 gap-2.5" aria-label="대표 시술 사진">
        <div className="h-[140px] min-w-0 flex-1 rounded-lg bg-photo" />
        <div className="h-[140px] min-w-0 flex-1 rounded-lg bg-photo" />
        <div className="h-[140px] min-w-0 flex-1 rounded-lg bg-photo" />
      </div>

      <div className="flex h-[140px] w-[150px] shrink-0 flex-col items-end justify-between">
        <button type="button" aria-label="찜하기" className="shrink-0">
          <Icon src="/icons/heart.svg" width={27} height={27} />
        </button>
        <button
          type="button"
          className="rounded-[22px] bg-accent px-7 py-[13px] text-[15px] font-medium text-white"
        >
          상세 보기
        </button>
      </div>
    </div>
  );
}
