import { notFound } from 'next/navigation';
import { toDesignerProfileData } from '@/components/designer-detail/data';
import { DesignerDetailShell } from '@/components/designer-detail/shell';
import { SiteHeader } from '@/components/site-header';
import { isApiError } from '@/lib/api/client';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerById } from '@/lib/designer/api';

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

  let designer;
  try {
    designer = await fetchDesignerById(id);
  } catch (error) {
    if (
      isApiError(error) &&
      (error.status === 404 ||
        error.code === 'DESIGNER_NOT_FOUND' ||
        error.code === 'VALIDATION_FAILED')
    ) {
      notFound();
    }
    throw error;
  }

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
