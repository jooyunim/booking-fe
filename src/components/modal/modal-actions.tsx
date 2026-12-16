import type { ReactNode } from 'react';

type ModalActionsProps = {
  children: ReactNode;
};

export function ModalActions({ children }: ModalActionsProps) {
  return (
    <div className="flex w-full shrink-0 items-start gap-2.5 overflow-hidden pt-1">{children}</div>
  );
}
