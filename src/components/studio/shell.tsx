import type { ReactNode } from 'react';
import { StudioBottomTabBar, type StudioTabActive } from '@/components/studio/bottom-tab-bar';
import { StudioSidebar, type StudioSidebarActive } from '@/components/studio/sidebar';

type StudioShellProps = {
  /** 사이드바 메뉴에 없는 화면(알림 등)은 생략한다. */
  active?: StudioSidebarActive;
  /** 모바일 하단 탭. 프로필·통계 등은 more, 탭에 없는 화면은 `null` */
  mobileTab?: StudioTabActive | null;
  children: ReactNode;
};

export function StudioShell({ active, mobileTab = 'more', children }: StudioShellProps) {
  return (
    <>
      <div className="flex w-full flex-1 flex-col items-center pb-[72px] md:pb-0 md:py-8">
        <div className="flex w-full max-w-[1280px] flex-col gap-3.5 p-4 md:flex-row md:items-start md:gap-7 md:p-0">
          <StudioSidebar active={active} />
          {children}
        </div>
      </div>
      <StudioBottomTabBar active={mobileTab} />
    </>
  );
}
