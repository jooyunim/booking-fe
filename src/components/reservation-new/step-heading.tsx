type StepHeadingProps = {
  step: number;
  title: string;
  hint?: string;
};

export function StepHeading({ step, title, hint }: StepHeadingProps) {
  return (
    <div className="flex items-center gap-2.5 overflow-hidden">
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-accent text-[13px] font-bold leading-normal text-white"
      >
        {step}
      </span>
      <h2 className="shrink-0 text-[17px] font-bold leading-normal text-foreground">{title}</h2>
      {hint ? (
        <p className="shrink-0 text-[13px] font-normal leading-normal text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
