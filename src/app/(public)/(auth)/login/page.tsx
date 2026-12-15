import type { Metadata } from 'next';
import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';

export const metadata: Metadata = {
  title: '로그인',
  description: '나에게 맞는 헤어디자이너를 만나보세요.',
};

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <>
      <header className="flex h-14 w-full shrink-0 items-center bg-surface px-5 md:h-[78px] md:px-14">
        <Link href="/" className="shrink-0 text-2xl font-bold text-brand md:text-[30px]">
          mood.
        </Link>
      </header>

      <main className="flex w-full flex-1 flex-col items-center p-6 md:px-0 md:py-[72px]">
        <LoginForm nextPath={params.next} />
      </main>
    </>
  );
}
