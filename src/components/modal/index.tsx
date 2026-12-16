import type { ReactNode } from 'react';

export { ModalIcon } from './modal-icon';
export type { ModalIconName, ModalIconTone } from './modal-icon';
export { ModalSummary } from './modal-summary';
export type { ModalSummaryRow } from './modal-summary';
export { ModalOptionGroup } from './modal-option-group';
export type { ModalOption } from './modal-option-group';
export { ModalCheck } from './modal-check';
export { ModalField } from './modal-field';
export { ModalActions } from './modal-actions';
export { ModalButton } from './modal-button';
export type { ModalButtonVariant } from './modal-button';

export type ModalVariant = 'auto' | 'dialog' | 'sheet';

type ModalProps = {
  children: ReactNode;
  className?: string;
  /** auto: 모바일 바텀시트 / md+ 센터 다이얼로그 */
  variant?: ModalVariant;
  /** 오버레이(배경) 클릭 시 */
  onOverlayClick?: () => void;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
};

const OVERLAY_CLASS: Record<ModalVariant, string> = {
  auto: 'items-end md:items-center md:p-4',
  dialog: 'items-center p-4',
  sheet: 'items-end',
};

const PANEL_CLASS: Record<ModalVariant, string> = {
  auto: 'w-full gap-3.5 rounded-t-[20px] px-6 pb-8 pt-6 md:max-w-[440px] md:gap-4 md:rounded-[20px] md:p-7',
  dialog: 'w-full max-w-[440px] gap-4 rounded-[20px] p-7',
  sheet: 'w-full gap-3.5 rounded-t-[20px] px-6 pb-8 pt-6',
};

function ModalHandle() {
  return (
    <div className="flex w-full shrink-0 items-start justify-center" aria-hidden>
      <span className="h-1 w-10 rounded-[2px] bg-border-soft" />
    </div>
  );
}

export function Modal({
  children,
  className,
  variant = 'auto',
  onOverlayClick,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: ModalProps) {
  const showHandle = variant === 'sheet' || variant === 'auto';

  return (
    <div
      className={`fixed inset-0 z-[100] flex justify-center bg-black/40 ${OVERLAY_CLASS[variant]}`}
      role="presentation"
      onClick={onOverlayClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        className={`flex flex-col items-start overflow-hidden bg-surface ${PANEL_CLASS[variant]} ${className ?? ''}`}
        onClick={(event) => event.stopPropagation()}
      >
        {showHandle ? (
          <div className={variant === 'auto' ? 'w-full md:hidden' : 'w-full'}>
            <ModalHandle />
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

type ModalTitleProps = {
  id?: string;
  children: ReactNode;
};

export function ModalTitle({ id, children }: ModalTitleProps) {
  return (
    <h2 id={id} className="text-xl font-bold leading-normal text-foreground">
      {children}
    </h2>
  );
}

type ModalDescriptionProps = {
  id?: string;
  children: ReactNode;
};

export function ModalDescription({ id, children }: ModalDescriptionProps) {
  return (
    <p id={id} className="w-full text-[15px] font-normal leading-normal text-muted">
      {children}
    </p>
  );
}
