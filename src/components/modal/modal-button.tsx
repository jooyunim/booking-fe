import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ModalButtonVariant = 'secondary' | 'danger' | 'brand';

const VARIANT_CLASS: Record<ModalButtonVariant, string> = {
  secondary: 'border border-border-soft bg-surface text-foreground',
  danger: 'bg-danger text-white',
  brand: 'bg-accent text-white',
};

type ModalButtonProps = {
  variant: ModalButtonVariant;
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

export function ModalButton({
  variant,
  children,
  className,
  type = 'button',
  ...props
}: ModalButtonProps) {
  return (
    <button
      type={type}
      className={`flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl px-5 py-[15px] text-[15px] font-medium leading-normal md:py-3.5 ${VARIANT_CLASS[variant]} ${className ?? ''}`}
      {...props}
    >
      {children}
    </button>
  );
}
