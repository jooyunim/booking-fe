import type { Metadata } from 'next';
import Link from 'next/link';
import { SignupForm } from '@/components/auth/signup-form';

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
        <SignupForm />
      </main>
    </>
  );
}
