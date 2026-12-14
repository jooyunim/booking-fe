import Link from 'next/link';
import { MobileQuickMenu } from '@/components/account/mobile-quick-menu';

const PROFILE = {
  name: '임주연',
  email: 'jooyun@example.com',
  nickname: '주연',
  phone: '010-1234-5678',
} as const;

const INFO_ROWS = [
  { label: '이메일', value: PROFILE.email },
  { label: '닉네임', value: PROFILE.nickname },
  { label: '이름', value: PROFILE.name },
  { label: '휴대전화', value: PROFILE.phone },
] as const;

function ProfileHead({ size }: { size: 'mobile' | 'desktop' }) {
  const avatarClass = size === 'mobile' ? 'size-16' : 'size-20';
  const nameClass = size === 'mobile' ? 'text-lg' : 'text-[22px]';

  return (
    <div className="flex w-full items-center gap-4 overflow-hidden">
      <span
        className={`shrink-0 overflow-hidden rounded-full bg-photo ${avatarClass}`}
        aria-hidden
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden leading-normal">
        <p className={`font-bold text-foreground ${nameClass}`}>{PROFILE.name}</p>
        <p className="text-[13px] font-normal text-muted">{PROFILE.email}</p>
      </div>
    </div>
  );
}

export function ProfileView() {
  return (
    <div className="flex w-full min-w-0 flex-1 flex-col gap-4 overflow-hidden md:gap-0">
      <div className="md:hidden">
        <ProfileHead size="mobile" />
      </div>

      <MobileQuickMenu />

      <section
        aria-labelledby="profile-info-heading"
        className="flex w-full flex-col gap-[18px] overflow-hidden rounded-[14px] border border-border bg-surface p-5 md:gap-6 md:rounded-2xl md:p-8"
      >
        <div className="hidden md:block">
          <ProfileHead size="desktop" />
        </div>

        <h1
          id="profile-info-heading"
          className="text-base font-bold leading-normal text-foreground md:text-lg"
        >
          프로필 정보
        </h1>

        <dl className="flex w-full flex-col gap-[18px] md:gap-6">
          {INFO_ROWS.map((row) => (
            <div
              key={row.label}
              className="flex w-full items-center justify-between overflow-hidden py-1 leading-normal"
            >
              <dt className="shrink-0 text-sm font-normal text-muted">{row.label}</dt>
              <dd className="text-[15px] font-medium text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex w-full items-start pt-2 md:justify-end">
          <Link
            href="/account/profile"
            className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-border-soft bg-surface px-5 py-3.5 text-[15px] font-medium leading-normal text-foreground md:w-auto"
          >
            프로필 수정
          </Link>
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
