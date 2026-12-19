import type { UseFormRegisterReturn } from 'react-hook-form';
import { StepHeading } from './step-heading';

type NoteSectionProps = {
  placeholder: string;
  countLabel: string;
  maxLength: number;
  registration: UseFormRegisterReturn<'requestMessage'>;
  error?: string;
};

export function NoteSection({
  placeholder,
  countLabel,
  maxLength,
  registration,
  error,
}: NoteSectionProps) {
  return (
    <section
      aria-labelledby="reservation-step-4"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div id="reservation-step-4">
        <StepHeading step={4} title="추가 요청사항" hint="선택" />
      </div>

      <label className="flex h-[110px] w-full flex-col justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface p-3.5">
        <span className="sr-only">추가 요청사항</span>
        <textarea
          rows={3}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          className="min-h-0 w-full flex-1 resize-none bg-transparent text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint"
          {...registration}
        />
        <span className="shrink-0 self-end text-right text-xs font-normal leading-normal text-hint">
          {countLabel}
        </span>
      </label>
      {error ? <p className="text-sm font-medium text-danger">{error}</p> : null}
    </section>
  );
}
