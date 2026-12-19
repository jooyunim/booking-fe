import type { ReactNode } from 'react';
import { BookingPanel } from '@/components/designer-detail/booking-panel';
import { Breadcrumb } from '@/components/designer-detail/breadcrumb';
import { ContentTabs } from '@/components/designer-detail/content-tabs';
import { MobileBookingBar } from '@/components/designer-detail/mobile-booking-bar';
import { ProfileCard, type DesignerProfileData } from '@/components/designer-detail/profile-card';

type DesignerDetailShellProps = {
  designerId: string;
  designer: DesignerProfileData;
  children: ReactNode;
};

export function DesignerDetailShell({ designerId, designer, children }: DesignerDetailShellProps) {
  return (
    <>
      <main className="flex w-full flex-1 flex-col gap-3.5 px-4 pb-[88px] pt-4 md:gap-6 md:px-[54px] md:pb-[54px] md:pt-7">
        <div className="hidden md:block">
          <Breadcrumb designerName={designer.name} />
        </div>
        <ProfileCard designer={designer} />
        <div className="flex w-full flex-col gap-3.5 md:flex-row md:items-start md:gap-7">
          <section
            aria-label="상세 콘텐츠"
            className="flex min-w-0 flex-1 flex-col gap-3.5 md:gap-5"
          >
            <ContentTabs designerId={designerId} />
            {children}
          </section>
          <BookingPanel designerId={designerId} />
        </div>
      </main>
      <MobileBookingBar designerId={designerId} />
    </>
  );
}
