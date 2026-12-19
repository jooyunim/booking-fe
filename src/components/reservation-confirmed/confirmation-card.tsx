import Link from 'next/link';
import { Icon } from '@/components/icon';

export type ConfirmationRow = {
  label: string;
  value: string;
};

type ConfirmationCardProps = {
  title: string;
  description: string;
  rows: readonly ConfirmationRow[];
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function ConfirmationCard({
  title,
  description,
  rows,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: ConfirmationCardProps) {
  return (
    <section
      aria-labelledby="reservation-confirmed-title"
      className="flex w-full max-w-[560px] flex-col items-center gap-5 overflow-hidden md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
    >
      <span
        className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[36px] bg-success-bg"
        aria-hidden
      >
        <Icon src="/icons/check-online.svg" width={32} height={32} />
      </span>

      <div className="flex w-full flex-col items-center gap-2 overflow-hidden text-center leading-normal">
        <h1 id="reservation-confirmed-title" className="text-2xl font-bold text-foreground">
          {title}
        </h1>
        <p className="w-full text-sm font-normal text-muted">{description}</p>
      </div>

      <dl className="flex w-full flex-col gap-3 overflow-hidden rounded-[14px] bg-summary p-5 leading-normal whitespace-nowrap">
        {rows.map((row) => (
          <div key={row.label} className="flex w-full items-start justify-between overflow-hidden">
            <dt className="shrink-0 text-[13px] font-normal text-muted">{row.label}</dt>
            <dd className="shrink-0 text-right text-sm font-medium text-foreground">{row.value}</dd>
          </div>
        ))}
      </dl>

      <Link
        href={primaryHref}
        className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white"
      >
        {primaryLabel}
      </Link>

      <Link
        href={secondaryHref}
        className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-border-soft bg-surface px-5 py-4 text-base font-medium leading-normal text-foreground"
      >
        {secondaryLabel}
      </Link>
    </section>
  );
}
