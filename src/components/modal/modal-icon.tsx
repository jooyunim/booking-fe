import { Icon } from '@/components/icon';

export type ModalIconName = 'x' | 'alert' | 'trash' | 'ban' | 'check' | 'cal' | 'msg';

export type ModalIconTone = 'danger' | 'brand';

const ICON_SRC: Record<ModalIconName, string> = {
  x: '/icons/modal-x.svg',
  alert: '/icons/alert-24.svg',
  trash: '/icons/trash.svg',
  ban: '/icons/ban.svg',
  check: '/icons/check-brand.svg',
  cal: '/icons/calendar-24.svg',
  msg: '/icons/message-24.svg',
};

const TONE_CLASS: Record<ModalIconTone, string> = {
  danger: 'bg-danger-bg',
  brand: 'bg-chip',
};

type ModalIconProps = {
  name: ModalIconName;
  tone: ModalIconTone;
};

export function ModalIcon({ name, tone }: ModalIconProps) {
  return (
    <span
      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-3xl ${TONE_CLASS[tone]}`}
      aria-hidden
    >
      <Icon src={ICON_SRC[name]} width={24} height={24} />
    </span>
  );
}
