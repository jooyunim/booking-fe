import { Icon } from '@/components/icon';

export type ShopHoursRow = {
  label: string;
  value: string;
  muted?: boolean;
  danger?: boolean;
};

export type ShopExceptionRow = {
  date: string;
  note: string;
};

export type ShopInfoData = {
  intro: string;
  storeName: string;
  address: string;
  hours: readonly ShopHoursRow[];
  hoursNotice: string | null;
  exceptions: readonly ShopExceptionRow[];
  /** 영업시간·예외일 조회 실패 안내. 있으면 비어 있어도 섹션을 보여준다. */
  hoursError: string | null;
  cancelPolicy: string | null;
  cancelNote: string | null;
};

type ShopInfoProps = {
  data: ShopInfoData;
};

export function ShopInfo({ data }: ShopInfoProps) {
  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <section
        aria-labelledby="designer-intro-heading"
        className="flex w-full flex-col gap-2.5 rounded-2xl border border-border bg-surface p-[18px] md:p-6"
      >
        <h2 id="designer-intro-heading" className="text-lg font-bold text-foreground">
          디자이너 소개
        </h2>
        <p className="text-sm leading-[1.6] text-foreground">{data.intro}</p>
      </section>

      <section
        aria-labelledby="shop-info-heading"
        className="flex w-full flex-col gap-3.5 rounded-2xl border border-border bg-surface p-[18px] md:p-6"
      >
        <h2 id="shop-info-heading" className="text-lg font-bold text-foreground">
          매장 정보
        </h2>

        <div className="flex flex-col gap-1">
          <p className="text-base font-bold text-foreground">{data.storeName}</p>
          <p className="flex items-center gap-1.5 text-sm text-muted">
            <Icon src="/icons/map-pin-muted.svg" width={15} height={15} />
            <span>{data.address}</span>
          </p>
        </div>

        <div
          className="flex h-[170px] w-full flex-col items-center justify-center gap-1.5 rounded-xl bg-[#e9e1d8] md:h-[220px]"
          aria-label="지도 자리표시"
        >
          <Icon src="/icons/map-pin-28.svg" width={28} height={28} />
          <p className="text-xs font-medium text-muted">지도 (자리표시)</p>
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-1.5 rounded-[10px] border border-border-soft bg-surface px-[18px] py-3 text-sm font-medium text-foreground"
        >
          <Icon src="/icons/nav.svg" width={14} height={14} />
          지도 앱에서 길찾기
        </button>
      </section>

      {data.hoursError || data.hours.length > 0 || data.exceptions.length > 0 ? (
        <section
          aria-labelledby="shop-hours-heading"
          className="flex w-full flex-col gap-3 rounded-2xl border border-border bg-surface p-[18px] md:p-6"
        >
          <h2 id="shop-hours-heading" className="text-lg font-bold text-foreground">
            영업시간
          </h2>

          {data.hoursError ? (
            <p role="alert" className="text-sm text-danger">
              {data.hoursError}
            </p>
          ) : null}

          {data.hours.length > 0 ? (
            <ul className="flex w-full flex-col gap-3">
              {data.hours.map((row) => (
                <li key={row.label} className="flex w-full items-start justify-between text-sm">
                  <span className={`font-medium ${row.muted ? 'text-muted' : 'text-foreground'}`}>
                    {row.label}
                  </span>
                  <span
                    className={
                      row.danger ? 'font-medium text-danger' : 'font-normal text-foreground'
                    }
                  >
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          ) : data.hoursError ? null : (
            <p className="text-sm text-muted">등록된 주간 영업시간이 없어요.</p>
          )}

          {data.hoursNotice ? (
            <p className="flex w-full items-center gap-2 rounded-[10px] bg-summary px-3.5 py-2.5 text-xs text-muted">
              <Icon src="/icons/clock.svg" width={15} height={15} />
              <span>{data.hoursNotice}</span>
            </p>
          ) : null}

          {data.exceptions.length > 0 ? (
            <>
              <div className="h-px w-full bg-border" aria-hidden />
              <h3 className="text-[13px] font-bold text-foreground">휴무 · 예외일</h3>
              <ul className="flex w-full flex-col gap-3">
                {data.exceptions.map((row) => (
                  <li
                    key={row.date}
                    className="flex w-full items-start justify-between text-[13px]"
                  >
                    <span className="font-normal text-foreground">{row.date}</span>
                    <span className="font-medium text-muted">{row.note}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      ) : null}

      {data.cancelPolicy ? (
        <section
          aria-labelledby="cancel-policy-heading"
          className="flex w-full flex-col gap-2.5 rounded-2xl border border-border bg-surface p-[18px] md:p-6"
        >
          <h2 id="cancel-policy-heading" className="text-lg font-bold text-foreground">
            취소 정책
          </h2>

          <p className="flex w-full items-center gap-2 rounded-[10px] bg-success-bg px-3.5 py-3 text-[13px] font-medium text-success">
            <Icon src="/icons/check-success.svg" width={16} height={16} />
            <span>{data.cancelPolicy}</span>
          </p>

          {data.cancelNote ? <p className="w-full text-xs text-muted">{data.cancelNote}</p> : null}
        </section>
      ) : null}
    </div>
  );
}
