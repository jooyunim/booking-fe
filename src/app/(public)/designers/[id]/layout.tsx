import { DesignerDetailShell } from '@/components/designer-detail/shell';
import { SiteHeader } from '@/components/site-header';

type DesignerDetailLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
};

export default async function DesignerDetailLayout({
  children,
  params,
}: DesignerDetailLayoutProps) {
  const { id } = await params;

  return (
    <>
      <SiteHeader variant="member" activeHref="/designers" />
      <DesignerDetailShell designerId={id}>{children}</DesignerDetailShell>
    </>
  );
}
