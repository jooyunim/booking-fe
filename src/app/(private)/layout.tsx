import type { ReactNode } from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { SiteFooter } from '@/components/site-footer';
import { getSession } from '@/lib/auth/session';

export default async function PrivateLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  if (!session) {
    const headerList = await headers();
    const pathname = headerList.get('x-pathname') ?? '/';
    redirect(`/auth/continue?next=${encodeURIComponent(pathname)}`);
  }

  return (
    <>
      {children}
      <SiteFooter />
    </>
  );
}
