import { Icon } from '@/components/icon';
import type { ServiceItem } from '@/components/studio/services-data';

export type ServiceFormMode = 'create' | 'edit';
export type ServiceFormLayout = 'mobile' | 'panel';

type ServiceFormProps = {
  mode: ServiceFormMode;
  layout?: ServiceFormLayout;
  service?: ServiceItem;
};

const INPUT_CLASS =
  'h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm font-normal leading-normal text-foreground outline-none';

export function ServiceForm({ mode, layout = 'mobile', service }: ServiceFormProps) {
  const isEdit = mode === 'edit';
  const nameDefault = isEdit ? (service?.name ?? '레이어드컷') : undefined;
  const durationDefault = isEdit ? (service?.durationLabel ?? '60분') : '60분';
  const priceDefault = isEdit ? (service?.priceValue ?? '60,000') : undefined;
  const exposed = isEdit ? (service?.exposed ?? true) : true;

  if (layout === 'panel') {
    return (
      <section
        aria-labelledby="studio-service-edit-heading"
        className="flex w-full shrink-0 flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6 md:w-[360px]"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h2
            id="studio-service-edit-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            {isEdit ? '시술 수정' : '시술 추가'}
          </h2>
          {isEdit && nameDefault ? (
            <p className="text-[13px] font-normal leading-normal text-muted">{nameDefault}</p>
          ) : (
            <p className="text-[13px] font-normal leading-normal text-muted">
              시술명, 시간, 가격을 입력하세요.
            </p>
          )}
        </div>

        <ServiceFields
          nameDefault={nameDefault}
          durationDefault={durationDefault}
          priceDefault={priceDefault}
          exposed={exposed}
        />

        <div className="flex w-full gap-2.5 overflow-hidden">
          <button
            type="button"
            className="flex flex-1 items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-[18px] py-[13px] text-sm font-medium leading-normal text-foreground"
          >
            취소
          </button>
          <button
            type="button"
            className="flex flex-1 items-center justify-center overflow-hidden rounded-[10px] bg-accent px-[18px] py-[13px] text-sm font-medium leading-normal text-white"
          >
            저장
          </button>
        </div>

        {isEdit ? (
          <button
            type="button"
            className="w-full text-center text-[13px] font-medium leading-normal text-danger underline"
          >
            시술 삭제
          </button>
        ) : null}
      </section>
    );
  }

  return (
    <div className="flex w-full flex-1 flex-col">
      <div className="flex w-full flex-1 flex-col p-4 pb-[88px]">
        <section
          aria-labelledby="studio-service-form-heading"
          className="flex w-full flex-col gap-[18px] overflow-hidden rounded-2xl border border-border bg-surface p-5"
        >
          <h2 id="studio-service-form-heading" className="sr-only">
            {isEdit ? '시술 수정' : '시술 추가'}
          </h2>
          <ServiceFields
            nameDefault={nameDefault}
            durationDefault={durationDefault}
            priceDefault={priceDefault}
            exposed={exposed}
          />
        </section>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-start gap-2.5 border border-border bg-surface px-4 py-3 md:static md:z-auto md:mt-auto md:border-0 md:bg-transparent md:px-4 md:pb-4 md:pt-0">
        {isEdit ? (
          <button
            type="button"
            className="flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-danger-border bg-surface px-[18px] py-3.5 text-sm font-medium leading-normal text-danger"
          >
            삭제
          </button>
        ) : null}
        <button
          type="button"
          className="flex min-w-0 flex-1 items-center justify-center overflow-hidden rounded-[10px] bg-accent px-[18px] py-3.5 text-[15px] font-medium leading-normal text-white"
        >
          저장
        </button>
      </div>
    </div>
  );
}

type ServiceFieldsProps = {
  nameDefault: string | undefined;
  durationDefault: string;
  priceDefault: string | undefined;
  exposed: boolean;
};

function ServiceFields({
  nameDefault,
  durationDefault,
  priceDefault,
  exposed,
}: ServiceFieldsProps) {
  return (
    <>
      <div className="flex w-full flex-col gap-2 overflow-hidden">
        <label
          htmlFor="service-name"
          className="text-sm font-medium leading-normal text-foreground"
        >
          시술명
        </label>
        <input
          id="service-name"
          name="name"
          type="text"
          placeholder="예) 레이어드컷"
          defaultValue={nameDefault}
          className={INPUT_CLASS}
        />
      </div>

      <div className="flex w-full flex-col gap-2 overflow-hidden">
        <label
          htmlFor="service-duration"
          className="text-sm font-medium leading-normal text-foreground"
        >
          소요 시간
        </label>
        <button
          id="service-duration"
          type="button"
          className="flex h-12 w-full items-center justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 text-left text-sm font-normal leading-normal text-foreground"
        >
          {durationDefault}
          <Icon src="/icons/chevron-down-16.svg" width={16} height={16} />
        </button>
      </div>

      <div className="flex w-full flex-col gap-2 overflow-hidden">
        <label
          htmlFor="service-price"
          className="text-sm font-medium leading-normal text-foreground"
        >
          가격
        </label>
        <div className="flex h-12 w-full items-center justify-between overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5">
          <input
            id="service-price"
            name="price"
            type="text"
            inputMode="numeric"
            placeholder="0"
            defaultValue={priceDefault}
            className="min-w-0 flex-1 bg-transparent text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint"
          />
          <span className="shrink-0 text-sm font-normal leading-normal text-muted">원</span>
        </div>
      </div>

      <div className="flex w-full items-center justify-between overflow-hidden">
        <div className="flex flex-col gap-0.5 overflow-hidden">
          <p className="text-sm font-medium leading-normal text-foreground">고객에게 노출</p>
          <p className="text-xs font-normal leading-normal text-muted">
            끄면 고객에게 보이지 않아요.
          </p>
        </div>
        <Icon
          src={exposed ? '/icons/toggle-on.svg' : '/icons/toggle.svg'}
          width={44}
          height={24}
          alt={exposed ? '노출 중' : '미노출'}
        />
      </div>
    </>
  );
}
