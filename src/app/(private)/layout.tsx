import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { SiteFooter } from '@/components/site-footer';
import { readSession } from '@/lib/auth/session';

export default async function PrivateLayout({ children }: { children: ReactNode }) {
  const session = await readSession();

  if (session.status === 'unauthenticated') {
    const headerList = await headers();
    const pathname = headerList.get('x-pathname') ?? '/';
    redirect(`/auth/continue?next=${encodeURIComponent(pathname)}`);
  }

  // BE 장애·응답 형식 불일치는 재인증으로 풀리지 않는다. continue로 보내면 무한 리다이렉트가 되므로 에러로 끝낸다.
  if (session.status === 'unavailable') {
    throw new Error('세션을 확인할 수 없습니다.');
  }

  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
