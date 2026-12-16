import Link from 'next/link';

const PROFILE = {
  name: '임주연',
  email: 'jooyun@example.com',
  nickname: '주연',
  phone: '010-1234-5678',
} as const;

const INPUT_CLASS =
  'h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm font-normal leading-normal text-foreground outline-none';

function ProfileEditHead({ size }: { size: 'mobile' | 'desktop' }) {
  const avatarClass = size === 'mobile' ? 'size-16' : 'size-20';
  const nameClass = size === 'mobile' ? 'text-lg' : 'text-[22px]';

  return (
    <div className="flex w-full items-center gap-4 overflow-hidden">
      <span
        className={`shrink-0 overflow-hidden rounded-full bg-photo ${avatarClass}`}
        aria-hidden
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden leading-normal">
        <p className={`truncate font-bold text-foreground ${nameClass}`}>{PROFILE.name}</p>
        <p className="truncate text-[13px] font-normal text-muted">{PROFILE.email}</p>
      </div>
      <button
        type="button"
        className="shrink-0 overflow-hidden rounded-lg border border-border-soft bg-surface px-3.5 py-[9px] text-[13px] font-medium leading-normal text-foreground"
      >
        사진 변경
      </button>
    </div>
  );
}

export function ProfileEdit() {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 overflow-hidden md:gap-0">
      {/* 모바일: Head는 카드 밖 (Figma 14:408) */}
      <div className="md:hidden">
        <ProfileEditHead size="mobile" />
      </div>

      <section
        aria-labelledby="profile-edit-heading"
        className="flex w-full flex-col gap-[18px] overflow-hidden rounded-[14px] border border-border bg-surface p-5 md:gap-6 md:rounded-2xl md:p-8"
      >
        {/* PC: Head는 카드 안 */}
        <div className="hidden md:block">
          <ProfileEditHead size="desktop" />
        </div>

        <h1
          id="profile-edit-heading"
          className="text-base font-bold leading-normal text-foreground md:text-lg"
        >
          프로필 수정
        </h1>

        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="profile-email"
            className="text-sm font-medium leading-normal text-foreground"
          >
            이메일
          </label>
          <input
            id="profile-email"
            name="email"
            type="email"
            defaultValue={PROFILE.email}
            readOnly
            aria-describedby="profile-email-hint"
            className={`${INPUT_CLASS} bg-chip text-muted`}
          />
          <p id="profile-email-hint" className="text-xs font-normal leading-normal text-muted">
            이메일은 변경할 수 없어요.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="profile-nickname"
            className="text-sm font-medium leading-normal text-foreground"
          >
            닉네임
          </label>
          <input
            id="profile-nickname"
            name="nickname"
            type="text"
            defaultValue={PROFILE.nickname}
            autoComplete="nickname"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="profile-name"
            className="text-sm font-medium leading-normal text-foreground"
          >
            이름
          </label>
          <input
            id="profile-name"
            name="name"
            type="text"
            defaultValue={PROFILE.name}
            autoComplete="name"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex w-full flex-col gap-2">
          <label
            htmlFor="profile-phone"
            className="text-sm font-medium leading-normal text-foreground"
          >
            휴대전화
          </label>
          <input
            id="profile-phone"
            name="phone"
            type="tel"
            defaultValue={PROFILE.phone}
            autoComplete="tel"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex w-full gap-2.5 pt-2 md:justify-end">
          <Link
            href="/account"
            className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-border-soft bg-surface px-5 py-3.5 text-[15px] font-medium leading-normal text-foreground md:flex-none md:px-7"
          >
            취소
          </Link>
          <button
            type="button"
            className="flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-accent px-5 py-3.5 text-[15px] font-medium leading-normal text-white md:flex-none md:px-9"
          >
            저장
          </button>
        </div>

        <button
          type="button"
          className="w-fit text-[13px] font-normal leading-normal text-hint underline"
        >
          회원 탈퇴
        </button>
      </section>
    </div>
  );
}
