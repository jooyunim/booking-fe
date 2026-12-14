import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/icon';

export const metadata: Metadata = {
  title: '로그인',
  description: '나에게 맞는 헤어디자이너를 만나보세요.',
};

export default function LoginPage() {
  return (
    <>
      <header className="flex h-14 w-full shrink-0 items-center bg-surface px-5 md:h-[78px] md:px-14">
        <Link href="/" className="shrink-0 text-2xl font-bold text-brand md:text-[30px]">
          mood.
        </Link>
      </header>

      <main className="flex w-full flex-1 flex-col items-center p-6 md:px-0 md:py-[72px]">
        <section
          aria-labelledby="login-heading"
          className="flex w-full flex-col gap-5 md:max-w-[440px] md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
        >
          <div className="flex flex-col gap-1.5">
            <h1
              id="login-heading"
              className="text-[26px] font-bold leading-normal text-foreground md:text-[28px]"
            >
              로그인
            </h1>
            <p className="text-sm leading-normal text-muted">
              나에게 맞는 헤어디자이너를 만나보세요.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="login-email"
              className="text-sm font-medium leading-normal text-foreground"
            >
              이메일
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              defaultValue="jooyun@example.com"
              autoComplete="email"
              aria-invalid
              aria-describedby="login-error"
              className="h-12 w-full rounded-[10px] border border-danger bg-surface px-3.5 text-sm leading-normal text-foreground outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="login-password"
              className="text-sm font-medium leading-normal text-foreground"
            >
              비밀번호
            </label>
            <div className="flex h-12 w-full items-center justify-between rounded-[10px] border border-danger bg-surface px-3.5">
              <input
                id="login-password"
                name="password"
                type="password"
                defaultValue="password"
                autoComplete="current-password"
                aria-invalid
                aria-describedby="login-error"
                className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none"
              />
              <button type="button" aria-label="비밀번호 표시" className="shrink-0">
                <Icon src="/icons/eye.svg" width={18} height={18} />
              </button>
            </div>
          </div>

          <div
            id="login-error"
            role="alert"
            className="flex w-full items-center gap-2 rounded-[10px] bg-danger-bg px-3.5 py-[11px]"
          >
            <Icon src="/icons/alert.svg" width={16} height={16} />
            <p className="min-w-0 flex-1 text-[13px] font-medium leading-normal text-danger">
              이메일 또는 비밀번호가 올바르지 않아요.
            </p>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white"
          >
            로그인
          </button>

          <p className="flex items-start justify-center gap-2 text-sm leading-normal">
            <span className="text-muted">아직 회원이 아니신가요?</span>
            <Link href="/signup" className="font-bold text-brand underline">
              회원가입
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
