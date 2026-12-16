import type { ReactNode } from 'react';
import { StudioHeader } from '@/components/studio/header';
import { StudioMobileHeaderFromPath } from '@/components/studio/studio-mobile-header-from-path';

export default function StudioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <StudioHeader />
      <StudioMobileHeaderFromPath />
      <main className="flex w-full flex-1 flex-col">{children}</main>
    </>
  );
}
