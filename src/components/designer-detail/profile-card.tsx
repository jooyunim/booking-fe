import Image from 'next/image';
import { Icon } from '@/components/icon';

export type DesignerProfileData = {
  name: string;
  studio: string;
  tags: readonly string[];
  ratingSummary: string | null;
  ratingShort: string | null;
};

type ProfileCardProps = {
  designer: DesignerProfileData;
};

export function ProfileCard({ designer }: ProfileCardProps) {
  return (
    <section
      aria-label="디자이너 프로필"
      className="w-full rounded-2xl border border-border bg-surface p-4 md:flex md:items-center md:gap-7 md:p-7"
    >
      <MobileLayout designer={designer} />
      <DesktopLayout designer={designer} />
    </section>
  );
}

function MobileLayout({ designer }: ProfileCardProps) {
  return (
    <div className="flex flex-col gap-3 md:hidden">
      <div className="flex items-center gap-3.5">
        <Image
          src="/images/avatar.svg"
          alt=""
          width={72}
          height={72}
          className="size-[72px] shrink-0"
          unoptimized
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <h1 className="truncate text-[17px] font-bold text-foreground">{designer.name}</h1>
            <span
              className="flex size-[18px] shrink-0 items-center justify-center rounded-[9px] bg-accent"
              aria-label="인증됨"
            >
              <Icon src="/icons/check.svg" width={11} height={11} />
            </span>
          </div>
          <p className="text-xs text-muted">{designer.studio}</p>
          {designer.ratingShort ? (
            <p className="flex items-center gap-[5px] text-[13px] font-medium text-foreground">
              <Icon src="/icons/star.svg" width={14} height={14} />
              <span>{designer.ratingShort}</span>
            </p>
          ) : null}
        </div>
      </div>

      {designer.tags.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5">
          {designer.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[14px] bg-chip px-[11px] py-[5px] text-xs text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function DesktopLayout({ designer }: ProfileCardProps) {
  return (
    <div className="hidden w-full items-center gap-7 md:flex">
      <Image
        src="/images/avatar.svg"
        alt=""
        width={140}
        height={140}
        className="size-[140px] shrink-0"
        unoptimized
      />

      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <h1 className="text-[26px] font-bold text-foreground">{designer.name}</h1>
          <span
            className="flex size-[18px] shrink-0 items-center justify-center rounded-[9px] bg-accent"
            aria-label="인증됨"
          >
            <Icon src="/icons/check.svg" width={12} height={12} />
          </span>
        </div>

        <p className="text-[15px] text-muted">{designer.studio}</p>

        {designer.tags.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {designer.tags.map((tag) => (
              <li key={tag} className="rounded-2xl bg-chip px-3.5 py-1.5 text-sm text-foreground">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        {designer.ratingSummary ? (
          <p className="flex items-center gap-[5px] text-sm font-medium text-foreground">
            <Icon src="/icons/star.svg" width={15} height={15} />
            <span>{designer.ratingSummary}</span>
          </p>
        ) : null}
      </div>

      <button type="button" aria-label="찜하기" className="shrink-0">
        <Icon src="/icons/heart.svg" width={29} height={29} />
      </button>
    </div>
  );
}
