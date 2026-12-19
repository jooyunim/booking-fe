import Link from 'next/link';
import { Icon } from '@/components/icon';
import { StatusBadge, type ReservationStatus } from '@/components/reservation-list/status-badge';

export type ReservationDetailRow = {
  label: string;
  value: string;
};

export type ReservationPolicyNote = {
  tone: 'info' | 'alert';
  message: string;
  placement: 'detail' | 'footer';
};

export type ReservationAction =
  | { type: 'cancel'; href?: string; disabled?: boolean }
  | { type: 'cancel_request' }
  | { type: 'review'; href: string };

export type ReservationCardData = {
  id: string;
  datetimeLabel: string;
  summary: string;
  status: ReservationStatus;
  expanded?: boolean;
  /** 펼치기/접기 링크 */
  toggleHref?: string;
  action?: ReservationAction;
  details?: readonly ReservationDetailRow[];
  policyNote?: ReservationPolicyNote;
};

type ReservationCardProps = {
  reservation: ReservationCardData;
};

export function ReservationCard({ reservation }: ReservationCardProps) {
  const {
    datetimeLabel,
    summary,
    status,
    expanded = false,
    toggleHref,
    action,
    details,
    policyNote,
  } = reservation;

  const showDetail = expanded && details !== undefined && details.length > 0;
  const footerNote = !showDetail && policyNote?.placement === 'footer' ? policyNote : null;
  const detailNote = showDetail && policyNote?.placement === 'detail' ? policyNote : null;
  const hasInlineAction = action?.type === 'cancel' || action?.type === 'cancel_request';

  return (
    <article
      className={`flex w-full flex-col overflow-hidden rounded-2xl border bg-surface ${
        expanded ? 'border-accent' : 'border-border'
      }`}
    >
      <div
        className={`flex w-full overflow-hidden p-4 md:p-5 ${
          hasInlineAction
            ? 'flex-col gap-2.5 md:flex-row md:items-center md:gap-4'
            : 'flex-col md:flex-row md:items-center md:gap-4'
        }`}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden">
          <div className="flex w-full items-center gap-2.5 overflow-hidden">
            <h2 className="shrink-0 text-[15px] font-bold leading-normal text-foreground md:text-[17px]">
              {datetimeLabel}
            </h2>
            <StatusBadge status={status} />
            {action?.type === 'review' ? (
              <Link
                href={action.href}
                className="shrink-0 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium leading-normal text-white"
              >
                리뷰 쓰기
              </Link>
            ) : null}
            <span className="min-w-0 flex-1" aria-hidden />
            <ExpandToggle expanded={expanded} href={toggleHref} className="shrink-0 md:hidden" />
          </div>
          <p className="w-full text-[13px] font-normal leading-normal text-muted">{summary}</p>
        </div>

        {hasInlineAction ? (
          <div className="flex w-full shrink-0 items-center overflow-hidden md:w-auto md:gap-2.5">
            {action.type === 'cancel' ? (
              action.href && !action.disabled ? (
                <Link
                  href={action.href}
                  replace
                  scroll={false}
                  className="flex flex-1 items-center justify-center rounded-[10px] border border-danger-border bg-surface px-[18px] py-3 text-sm font-medium leading-normal text-danger md:flex-none md:py-2.5"
                >
                  취소
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="flex flex-1 items-center justify-center rounded-[10px] bg-neutral-badge px-[18px] py-3 text-sm font-medium leading-normal text-neutral-badge-fg md:flex-none md:py-2.5"
                >
                  취소
                </button>
              )
            ) : null}
            {action.type === 'cancel_request' ? (
              <button
                type="button"
                className="flex flex-1 items-center justify-center rounded-[10px] border border-accent bg-surface px-[18px] py-3 text-sm font-medium leading-normal text-brand md:flex-none md:py-2.5"
              >
                취소 요청
              </button>
            ) : null}
            <ExpandToggle
              expanded={expanded}
              href={toggleHref}
              className="hidden shrink-0 md:inline"
            />
          </div>
        ) : (
          <ExpandToggle
            expanded={expanded}
            href={toggleHref}
            className="hidden shrink-0 md:inline"
          />
        )}
      </div>

      {showDetail ? (
        <>
          <div className="h-px w-full bg-border" aria-hidden />
          <div className="flex w-full flex-col gap-3 overflow-hidden p-4 md:p-5">
            <dl className="flex w-full flex-col gap-3 overflow-hidden">
              {details.map((row) => (
                <div
                  key={row.label}
                  className="flex w-full items-start gap-4 overflow-hidden leading-normal"
                >
                  <dt className="w-[70px] shrink-0 text-[13px] font-normal text-muted">
                    {row.label}
                  </dt>
                  <dd className="min-w-0 flex-1 text-sm font-medium text-foreground">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            {detailNote ? <PolicyNote note={detailNote} boxed /> : null}
          </div>
        </>
      ) : null}

      {footerNote ? (
        <div className="flex w-full items-center gap-2 overflow-hidden px-4 pb-3.5 md:px-5">
          <PolicyNote note={footerNote} />
        </div>
      ) : null}
    </article>
  );
}

type ExpandToggleProps = {
  expanded: boolean;
  href?: string;
  className: string;
};

function ExpandToggle({ expanded, href, className }: ExpandToggleProps) {
  const icon = (
    <Icon
      src={expanded ? '/icons/chevron-up-20.svg' : '/icons/chevron-down-20.svg'}
      width={20}
      height={20}
    />
  );
  if (!href) {
    return (
      <span className={className} aria-hidden>
        {icon}
      </span>
    );
  }
  return (
    <Link
      href={href}
      replace
      scroll={false}
      aria-expanded={expanded}
      aria-label={expanded ? '상세 접기' : '상세 보기'}
      className={className}
    >
      {icon}
    </Link>
  );
}

type PolicyNoteProps = {
  note: ReservationPolicyNote;
  boxed?: boolean;
};

function PolicyNote({ note, boxed = false }: PolicyNoteProps) {
  const isAlert = note.tone === 'alert';
  const content = (
    <>
      <span className="shrink-0" aria-hidden>
        <Icon src={isAlert ? '/icons/alert-15.svg' : '/icons/info-15.svg'} width={15} height={15} />
      </span>
      <p
        className={`min-w-0 flex-1 text-xs leading-normal ${
          isAlert ? 'font-medium text-danger' : 'font-normal text-muted'
        }`}
      >
        {note.message}
      </p>
    </>
  );

  if (boxed) {
    return (
      <div className="flex w-full items-center gap-2 overflow-hidden rounded-[10px] bg-summary px-3.5 py-[11px]">
        {content}
      </div>
    );
  }

  return content;
}
