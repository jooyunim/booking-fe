import { Icon } from '@/components/icon';

export type ToastVariant = 'network' | 'permission';

type ToastConfig = {
  iconSrc: string;
  title: string;
  description: string;
  actionLabel: string;
  actionStyle: 'outline' | 'solid';
};

const TOAST_CONFIG: Record<ToastVariant, ToastConfig> = {
  network: {
    iconSrc: '/icons/toast-wifi.svg',
    title: '네트워크 연결이 불안정해요',
    description: '잠시 후 다시 시도해 주세요.',
    actionLabel: '다시 시도',
    actionStyle: 'outline',
  },
  permission: {
    iconSrc: '/icons/toast-lock.svg',
    title: '접근 권한이 없어요',
    description: '로그인 상태나 권한을 확인해 주세요.',
    actionLabel: '홈으로 이동',
    actionStyle: 'solid',
  },
};

type ToastProps = {
  variant: ToastVariant;
  onAction?: () => void;
  className?: string;
};

export function Toast({ variant, onAction, className }: ToastProps) {
  const { iconSrc, title, description, actionLabel, actionStyle } = TOAST_CONFIG[variant];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full max-w-[560px] items-center gap-3 overflow-hidden rounded-[14px] bg-foreground px-[18px] py-3.5 shadow-[0px_8px_24px_0px_rgba(0,0,0,0.18)] ${className ?? ''}`}
    >
      <span className="relative size-[22px] shrink-0" aria-hidden>
        <Icon src={iconSrc} width={22} height={22} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5 overflow-hidden">
        <p className="w-full text-sm font-bold leading-normal text-white">{title}</p>
        <p className="w-full text-[13px] font-normal leading-normal text-toast-desc">
          {description}
        </p>
      </div>

      <button
        type="button"
        className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-[9px] text-[13px] font-medium leading-normal ${
          actionStyle === 'outline' ? 'border border-muted text-white' : 'bg-white text-foreground'
        }`}
        onClick={onAction}
      >
        {actionLabel}
      </button>
    </div>
  );
}
