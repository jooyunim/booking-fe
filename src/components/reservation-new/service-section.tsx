import { Icon } from '@/components/icon';
import { StepHeading } from './step-heading';

export type ServiceOption = {
  id: string;
  name: string;
  durationLabel: string;
  priceLabel: string;
};

type ServiceSectionProps = {
  services: readonly ServiceOption[];
  selectedId: string;
  onSelect: (id: string) => void;
};

export function ServiceSection({ services, selectedId, onSelect }: ServiceSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-1"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-1">
        <StepHeading step={1} title="시술 선택" />
      </div>

      {services.length === 0 ? (
        <p className="text-sm font-normal leading-normal text-muted">
          아직 예약할 수 있는 시술이 없어요.
        </p>
      ) : (
        <ul role="radiogroup" aria-label="시술 선택" className="flex w-full flex-col gap-4">
          {services.map((service) => {
            const selected = service.id === selectedId;

            return (
              <li key={service.id} className="w-full">
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onSelect(service.id)}
                  className={`flex w-full items-center gap-3 overflow-hidden rounded-xl border px-4 py-3.5 ${
                    selected ? 'border-accent bg-role-selected' : 'border-border-soft bg-surface'
                  }`}
                >
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border ${
                      selected ? 'border-accent bg-accent' : 'border-border-soft bg-surface'
                    }`}
                  >
                    {selected ? <Icon src="/icons/check-white.svg" width={12} height={12} /> : null}
                  </span>

                  <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 overflow-hidden whitespace-nowrap">
                    <span
                      className={`text-[15px] leading-normal text-foreground ${
                        selected ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {service.name}
                    </span>
                    <span className="text-xs font-normal leading-normal text-muted">
                      {service.durationLabel}
                    </span>
                  </span>

                  <span className="shrink-0 text-[15px] font-bold leading-normal text-foreground">
                    {service.priceLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
