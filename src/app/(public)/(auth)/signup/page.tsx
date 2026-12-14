import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icon';

export const metadata: Metadata = {
  title: '회원가입',
  description: '어떤 계정으로 가입할까요?',
};

export default function SignupPage() {
  return (
    <>
      <header className="flex h-14 w-full shrink-0 items-center bg-surface px-5 md:h-[78px] md:px-14">
        <Link href="/" className="shrink-0 text-2xl font-bold text-brand md:text-[30px]">
          mood.
        </Link>
      </header>

      <main className="flex w-full flex-1 flex-col items-center p-6 md:px-0 md:py-14">
        <section
          aria-labelledby="signup-heading"
          className="flex w-full flex-col gap-5 md:max-w-[560px] md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
        >
          <div className="flex flex-col gap-1.5">
            <h1
              id="signup-heading"
              className="text-[26px] font-bold leading-normal text-foreground md:text-[28px]"
            >
              회원가입
            </h1>
            <p className="text-sm leading-normal text-muted">어떤 계정으로 가입할까요?</p>
          </div>

          <fieldset className="flex gap-3 border-0 p-0">
            <legend className="sr-only">계정 유형</legend>
            <button
              type="button"
              aria-pressed="true"
              className="flex min-w-0 flex-1 flex-col gap-2 rounded-[14px] border border-accent bg-role-selected p-4 text-left"
            >
              <span className="flex w-full items-center justify-between">
                <Icon src="/icons/user-role.svg" width={22} height={22} />
                <span className="flex size-5 items-center justify-center rounded-[10px] border border-accent bg-accent">
                  <Icon src="/icons/check-white.svg" width={12} height={12} />
                </span>
              </span>
              <span className="text-base font-bold leading-normal text-foreground">고객</span>
              <span className="text-xs leading-normal text-muted">
                헤어디자이너를 찾고 예약해요
              </span>
            </button>
            <button
              type="button"
              aria-pressed="false"
              className="flex min-w-0 flex-1 flex-col gap-2 rounded-[14px] border border-border-soft bg-surface p-4 text-left"
            >
              <span className="flex w-full items-center justify-between">
                <Icon src="/icons/scissors.svg" width={22} height={22} />
                <span
                  className="size-5 rounded-[10px] border border-border-soft bg-surface"
                  aria-hidden
                />
              </span>
              <span className="text-base font-bold leading-normal text-foreground">디자이너</span>
              <span className="text-xs leading-normal text-muted">
                시술을 등록하고 예약을 관리해요
              </span>
            </button>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="signup-email"
              className="text-sm font-medium leading-normal text-foreground"
            >
              이메일
            </label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="example@mood.com"
              autoComplete="email"
              className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="signup-password"
              className="text-sm font-medium leading-normal text-foreground"
            >
              비밀번호
            </label>
            <div className="flex h-12 w-full items-center justify-between rounded-[10px] border border-border-soft bg-surface px-3.5">
              <input
                id="signup-password"
                name="password"
                type="password"
                placeholder="8자 이상, 영문·숫자 포함"
                autoComplete="new-password"
                className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none placeholder:text-hint"
              />
              <button type="button" aria-label="비밀번호 표시" className="shrink-0">
                <Icon src="/icons/eye.svg" width={18} height={18} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="signup-password-confirm"
              className="text-sm font-medium leading-normal text-foreground"
            >
              비밀번호 확인
            </label>
            <div className="flex h-12 w-full items-center justify-between rounded-[10px] border border-danger bg-surface px-3.5">
              <input
                id="signup-password-confirm"
                name="passwordConfirm"
                type="password"
                defaultValue="123456"
                autoComplete="new-password"
                aria-invalid
                aria-describedby="signup-error"
                className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none"
              />
              <button type="button" aria-label="비밀번호 확인 표시" className="shrink-0">
                <Icon src="/icons/eye.svg" width={18} height={18} />
              </button>
            </div>
          </div>

          <div className="flex w-full flex-col gap-5 md:flex-row md:gap-3">
            <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
              <label
                htmlFor="signup-nickname"
                className="text-sm font-medium leading-normal text-foreground"
              >
                닉네임
              </label>
              <input
                id="signup-nickname"
                name="nickname"
                type="text"
                placeholder="닉네임"
                autoComplete="nickname"
                className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint"
              />
            </div>
            <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
              <label
                htmlFor="signup-name"
                className="text-sm font-medium leading-normal text-foreground"
              >
                이름
              </label>
              <input
                id="signup-name"
                name="name"
                type="text"
                placeholder="이름"
                autoComplete="name"
                className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="signup-phone"
              className="text-sm font-medium leading-normal text-foreground"
            >
              휴대전화
            </label>
            <input
              id="signup-phone"
              name="phone"
              type="tel"
              placeholder="010-0000-0000"
              autoComplete="tel"
              className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint"
            />
          </div>

          <div
            id="signup-error"
            role="alert"
            className="flex w-full items-center gap-2 rounded-[10px] bg-danger-bg px-3.5 py-[11px]"
          >
            <Icon src="/icons/alert.svg" width={16} height={16} />
            <p className="min-w-0 flex-1 text-[13px] font-medium leading-normal text-danger">
              비밀번호가 일치하지 않아요.
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white"
          >
            회원가입
          </button>

          <p className="flex items-start justify-center gap-2 text-sm leading-normal">
            <span className="text-muted">이미 계정이 있으신가요?</span>
            <Link href="/login" className="font-bold text-brand underline">
              로그인
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
