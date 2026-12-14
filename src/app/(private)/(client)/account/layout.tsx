import { SiteHeader } from '@/components/site-header';

export default function AccountLayout({ children }: LayoutProps<'/account'>) {
  return (
    <>
      <SiteHeader variant="member" />
      <main className="flex w-full flex-1 flex-col">{children}</main>
    </>
  );
}
