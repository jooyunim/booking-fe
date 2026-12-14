import { Icon } from '@/components/icon';

type ModalCheckProps = {
  label: string;
  checked?: boolean;
};

export function ModalCheck({ label, checked = false }: ModalCheckProps) {
  return (
    <div
      role="checkbox"
      aria-checked={checked}
      className="flex w-full shrink-0 items-center gap-2.5 overflow-hidden"
    >
      <span
        className={`flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-[5px] ${
          checked ? 'bg-accent' : 'border border-border-soft bg-surface'
        }`}
        aria-hidden
      >
        {checked ? <Icon src="/icons/check-white.svg" width={14} height={14} /> : null}
      </span>
      <span className="text-sm font-normal leading-normal text-foreground">{label}</span>
    </div>
  );
}
