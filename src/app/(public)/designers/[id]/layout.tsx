import { DesignerDetailShell } from '@/components/designer-detail/shell';
import { SiteHeader } from '@/components/site-header';
import { getSession } from '@/lib/auth/session';

type DesignerDetailLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
};

export default async function DesignerDetailLayout({
  children,
  params,
}: DesignerDetailLayoutProps) {
  const { id } = await params;
  const session = await getSession();
  const displayName = session?.nickname ?? session?.name;

  return (
    <>
      <SiteHeader
        variant={session ? 'member' : 'guest'}
        activeHref="/designers"
        displayName={displayName ?? undefined}
      />
      <DesignerDetailShell designerId={id}>{children}</DesignerDetailShell>
    </>
  );
}
