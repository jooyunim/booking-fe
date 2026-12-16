import { Icon } from '@/components/icon';

type ModalFieldProps = {
  label: string;
  placeholder: string;
  value?: string;
};

export function ModalField({ label, placeholder, value }: ModalFieldProps) {
  const empty = value === undefined || value === '';

  return (
    <div className="flex w-full shrink-0 flex-col items-start gap-2 overflow-hidden">
      <span className="text-sm font-medium leading-normal text-foreground">{label}</span>
      <button
        type="button"
        className="flex h-12 w-full shrink-0 items-center justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5"
      >
        <span
          className={`text-sm font-normal leading-normal ${
            empty ? 'text-hint' : 'text-foreground'
          }`}
        >
          {empty ? placeholder : value}
        </span>
        <Icon src="/icons/chevron-down-muted.svg" width={16} height={16} />
      </button>
    </div>
  );
}
