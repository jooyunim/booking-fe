import { toDesignerProfileData } from '@/components/designer-detail/data';
import { DesignerDetailShell } from '@/components/designer-detail/shell';
import { SiteHeader } from '@/components/site-header';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerOrNotFound } from '@/lib/designer/fetch-designer-or-not-found';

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

  const designer = await fetchDesignerOrNotFound(id);

  return (
    <>
      <SiteHeader
        variant={session ? 'member' : 'guest'}
        activeHref="/designers"
        displayName={displayName ?? undefined}
      />
      <DesignerDetailShell designerId={id} designer={toDesignerProfileData(designer)}>
        {children}
      </DesignerDetailShell>
    </>
  );
}
