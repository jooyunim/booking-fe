import type { ReactNode } from 'react';
import { AccountSidebar, type AccountSidebarActive } from '@/components/account/sidebar';

type AccountShellProps = {
  active: AccountSidebarActive;
  children: ReactNode;
};

export function AccountShell({ active, children }: AccountShellProps) {
  return (
    <div className="flex w-full flex-1 flex-col items-center md:py-8">
      <div className="flex w-full max-w-[1200px] flex-col gap-4 p-4 md:flex-row md:items-start md:gap-7 md:p-0">
        <AccountSidebar active={active} />
        {children}
      </div>
    </div>
  );
}
