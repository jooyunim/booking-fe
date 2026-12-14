export type ModalSummaryRow = {
  label: string;
  value: string;
};

type ModalSummaryProps = {
  rows: readonly ModalSummaryRow[];
};

export function ModalSummary({ rows }: ModalSummaryProps) {
  return (
    <dl className="flex w-full shrink-0 flex-col gap-2.5 overflow-hidden rounded-xl bg-summary p-4">
      {rows.map((row) => (
        <div key={row.label} className="flex w-full items-start justify-between">
          <dt className="text-[13px] font-normal leading-normal text-muted">{row.label}</dt>
          <dd className="text-sm font-medium leading-normal text-foreground">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
