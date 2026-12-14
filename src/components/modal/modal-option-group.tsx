import { Icon } from '@/components/icon';

export type ModalOption = {
  id: string;
  label: string;
  showCheck?: boolean;
};

type ModalOptionGroupProps = {
  options: readonly ModalOption[];
  selectedId: string;
};

export function ModalOptionGroup({ options, selectedId }: ModalOptionGroupProps) {
  return (
    <div role="radiogroup" className="flex w-full shrink-0 items-start gap-2.5 overflow-hidden">
      {options.map((option) => {
        const selected = option.id === selectedId;

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected}
            className={`flex min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-xl border py-3.5 ${
              selected
                ? 'border-accent bg-role-selected font-bold text-foreground'
                : 'border-border-soft bg-surface font-normal text-foreground'
            }`}
          >
            {selected && option.showCheck !== false ? (
              <Icon src="/icons/check-accent.svg" width={16} height={16} />
            ) : null}
            <span className="text-[15px] leading-normal">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
