import Image from 'next/image';

export type SummaryRow = {
  label: string;
  value: string;
  emphasize?: boolean;
};

type SummaryPanelProps = {
  designerName: string;
  studio: string;
  rows: readonly SummaryRow[];
  notice: string;
  submitting: boolean;
  error?: string;
};

export function SummaryPanel({
  designerName,
  studio,
  rows,
  notice,
  submitting,
  error,
}: SummaryPanelProps) {
  return (
    <aside
      aria-label="예약 요약"
      className="hidden w-full shrink-0 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6 md:sticky md:top-8 md:flex md:w-[340px]"
    >
      <div className="flex items-center gap-3 overflow-hidden">
        <Image
          src="/images/designer-avatar.svg"
          alt=""
          width={52}
          height={52}
          className="size-[52px] shrink-0 rounded-full"
          unoptimized
        />
        <div className="flex min-w-0 flex-col items-start gap-0.5 overflow-hidden whitespace-nowrap">
          <p className="text-base font-bold leading-normal text-foreground">{designerName}</p>
          <p className="text-xs font-normal leading-normal text-muted">{studio}</p>
        </div>
      </div>

      <hr className="h-px w-full border-0 bg-border" />

      <dl className="flex w-full flex-col gap-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex w-full items-start justify-between overflow-hidden whitespace-nowrap"
          >
            <dt className="shrink-0 text-[13px] font-normal leading-normal text-muted">
              {row.label}
            </dt>
            <dd
              className={`shrink-0 leading-normal text-foreground ${
                row.emphasize ? 'text-lg font-bold' : 'text-sm font-medium'
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {error ? (
        <p role="alert" className="w-full text-sm font-medium leading-normal text-danger">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white disabled:opacity-60"
      >
        {submitting ? '예약 중…' : '예약하기'}
      </button>

      <p className="w-full text-xs font-normal leading-normal text-muted">{notice}</p>
    </aside>
  );
}
