import { Icon } from '@/components/icon';

export type ProfileFormMode = 'register' | 'edit';

type ProfileFormProps = {
  mode: ProfileFormMode;
};

const SPECIALTIES = ['커트', '펌', '염색', '클리닉'] as const;
type Specialty = (typeof SPECIALTIES)[number];

const EDIT_DATA = {
  workplaceName: '어반헤어 스튜디오',
  address: '서울 강남구 테헤란로 123',
  addressDetail: '2층 어반헤어',
  specialties: ['커트', '펌', '염색'] as readonly Specialty[],
  tagline: '레이어드컷·빌드펌 전문, 7년차',
  taglineCount: '16 / 40',
  bio: '7년간 강남에서 활동하며 손질이 쉬운 숏컷과 레이어드컷을 주로 합니다. 상담을 충분히 하고 얼굴형과 모질에 맞춰 제안드려요.',
  bioCount: '62 / 500',
  portfolioCount: 5,
} as const;

const INPUT_CLASS =
  'h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint';

export function ProfileForm({ mode }: ProfileFormProps) {
  const isEdit = mode === 'edit';
  const selected: readonly Specialty[] = isEdit ? EDIT_DATA.specialties : [];

  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-3.5 md:gap-5">
      <section
        aria-labelledby="studio-profile-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h1
            id="studio-profile-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            프로필
          </h1>
          <p className="text-[13px] font-normal leading-normal text-muted">
            고객에게 보여지는 정보예요.
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-5 overflow-hidden md:flex-row md:items-start md:gap-8">
          <div className="flex shrink-0 flex-col items-center gap-2.5 overflow-hidden">
            <div
              className="flex size-[140px] items-center justify-center overflow-hidden rounded-3xl bg-photo md:size-[180px]"
              aria-hidden
            >
              {isEdit ? null : <Icon src="/icons/image.svg" width={36} height={36} />}
            </div>
            <button
              type="button"
              className="overflow-hidden rounded-lg border border-border-soft bg-surface px-4 py-2 text-[13px] font-medium leading-normal text-foreground"
            >
              {isEdit ? '사진 변경' : '사진 등록'}
            </button>
            <p className="text-[11px] font-normal leading-normal text-hint">JPG, PNG · 5MB 이하</p>
          </div>

          <div className="flex w-full min-w-0 flex-1 flex-col gap-[18px] overflow-hidden">
            <div className="flex w-full flex-col gap-2">
              <label
                htmlFor="workplace-name"
                className="text-sm font-medium leading-normal text-foreground"
              >
                근무지명
              </label>
              <input
                id="workplace-name"
                name="workplaceName"
                type="text"
                placeholder="예) 어반헤어 스튜디오"
                defaultValue={isEdit ? EDIT_DATA.workplaceName : undefined}
                className={INPUT_CLASS}
              />
            </div>

            <fieldset className="flex w-full flex-col gap-2 border-0 p-0">
              <legend className="text-sm font-medium leading-normal text-foreground">주소</legend>
              <div className="flex w-full gap-2">
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="주소를 검색해 주세요"
                  readOnly
                  defaultValue={isEdit ? EDIT_DATA.address : undefined}
                  className={`${INPUT_CLASS} min-w-0 flex-1`}
                />
                <button
                  type="button"
                  className="shrink-0 overflow-hidden rounded-[10px] border border-border-soft bg-surface px-4 py-3.5 text-sm font-medium leading-normal text-foreground"
                >
                  주소 검색
                </button>
              </div>
              <input
                id="address-detail"
                name="addressDetail"
                type="text"
                placeholder="상세 주소 (동·호수 등)"
                defaultValue={isEdit ? EDIT_DATA.addressDetail : undefined}
                className={INPUT_CLASS}
              />
            </fieldset>

            <fieldset className="flex w-full flex-col gap-2 border-0 p-0">
              <legend className="text-sm font-medium leading-normal text-foreground">
                전문 분야
              </legend>
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((label) => {
                  const pressed = selected.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={pressed}
                      className={`overflow-hidden rounded-[18px] px-3.5 py-[7px] text-sm leading-normal ${
                        pressed
                          ? 'bg-accent font-medium text-white'
                          : 'border border-border-soft bg-surface font-normal text-foreground'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex w-full flex-col gap-2">
              <label
                htmlFor="tagline"
                className="text-sm font-medium leading-normal text-foreground"
              >
                한 줄 소개
              </label>
              <input
                id="tagline"
                name="tagline"
                type="text"
                maxLength={40}
                placeholder="예) 얼굴형에 맞는 숏컷·레이어드 전문"
                defaultValue={isEdit ? EDIT_DATA.tagline : undefined}
                className={INPUT_CLASS}
              />
              <p className="w-full text-right text-xs font-normal leading-normal text-hint">
                {isEdit ? EDIT_DATA.taglineCount : '0 / 40'}
              </p>
            </div>

            <div className="flex w-full flex-col gap-2">
              <label htmlFor="bio" className="text-sm font-medium leading-normal text-foreground">
                소개
              </label>
              <textarea
                id="bio"
                name="bio"
                maxLength={500}
                rows={5}
                placeholder="경력, 시술 스타일, 상담 방식 등을 자유롭게 소개해 주세요."
                defaultValue={isEdit ? EDIT_DATA.bio : undefined}
                className="h-[130px] w-full resize-none rounded-[10px] border border-border-soft bg-surface p-3.5 text-sm font-normal leading-normal text-foreground outline-none placeholder:text-hint"
              />
              <p className="w-full text-right text-xs font-normal leading-normal text-hint">
                {isEdit ? EDIT_DATA.bioCount : '0 / 500'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="studio-portfolio-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h2
            id="studio-portfolio-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            포트폴리오 사진
          </h2>
          <p className="text-[13px] font-normal leading-normal text-muted">
            최대 12장 · 고객 리스트에 대표 3장이 먼저 보여요.
          </p>
        </div>

        <div className="grid w-full grid-cols-3 gap-2.5 md:grid-cols-6">
          {isEdit
            ? Array.from({ length: EDIT_DATA.portfolioCount }, (_, index) => (
                <div
                  key={`portfolio-${index}`}
                  className="h-[100px] overflow-hidden rounded-xl bg-photo md:h-[120px]"
                  aria-hidden
                />
              ))
            : null}
          <button
            type="button"
            className="flex h-[100px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-dashed border-accent md:h-[120px]"
          >
            <Icon src="/icons/plus.svg" width={22} height={22} />
            <span className="text-xs font-medium leading-normal text-brand">사진 추가</span>
          </button>
        </div>
      </section>

      <div className="flex w-full items-start gap-2.5 md:justify-end">
        {isEdit ? (
          <button
            type="button"
            className="flex flex-1 items-center justify-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-8 py-3.5 text-sm font-medium leading-normal text-foreground md:flex-none md:px-8"
          >
            취소
          </button>
        ) : null}
        <button
          type="button"
          className={`flex items-center justify-center overflow-hidden rounded-[10px] bg-accent py-3.5 text-sm font-medium leading-normal text-white ${
            isEdit ? 'flex-1 px-11 md:flex-none md:px-11' : 'w-full px-5 md:w-auto md:px-[52px]'
          }`}
        >
          {isEdit ? '저장' : '등록'}
        </button>
      </div>
    </div>
  );
}
