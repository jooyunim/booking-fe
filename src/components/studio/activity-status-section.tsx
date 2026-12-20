import Link from 'next/link';
import type { DesignerStatus } from '@/lib/designer/schema';

type ActivityStatusSectionProps = {
  status: DesignerStatus;
  /** 확인 모달을 여는 주소 */
  confirmHref: string;
};

/** 활동 상태(예약 받기) 표시와 전환 버튼. 전환은 확인 모달에서 한다 (OD-15). */
export function ActivityStatusSection({ status, confirmHref }: ActivityStatusSectionProps) {
  const active = status === 'ACTIVE';

  return (
    <section
      aria-labelledby="studio-activity-heading"
      className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
    >
      <div className="flex w-full items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-[3px]">
          <h2
            id="studio-activity-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            예약 받기
          </h2>
          <p className="text-[13px] font-normal leading-normal text-muted">
            {active
              ? '고객에게 프로필이 보이고 새 예약을 받고 있어요.'
              : '활동 중지 중이에요. 고객에게 프로필이 보이지 않고 새 예약을 받지 않아요.'}
          </p>
        </div>
        <p
          className={`shrink-0 rounded-[20px] px-3 py-1 text-xs font-medium leading-normal ${
            active ? 'bg-role-selected text-brand' : 'bg-chip text-muted'
          }`}
        >
          {active ? '활동 중' : '활동 중지'}
        </p>
      </div>

      <Link
        href={confirmHref}
        scroll={false}
        className={`inline-flex h-11 w-full items-center justify-center rounded-xl text-sm font-medium leading-normal md:w-auto md:self-start md:px-5 ${
          active ? 'border border-border-soft bg-surface text-danger' : 'bg-accent text-white'
        }`}
      >
        {active ? '활동 중지하기' : '활동 다시 시작하기'}
      </Link>
    </section>
  );
}
