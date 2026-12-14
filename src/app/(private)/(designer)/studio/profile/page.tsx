import type { Metadata } from 'next';
import { ProfileForm, type ProfileFormMode } from '@/components/studio/profile-form';
import { StudioShell } from '@/components/studio/shell';

type StudioProfilePageProps = {
  searchParams: Promise<{ mode?: string }>;
};

function resolveMode(value: string | undefined): ProfileFormMode {
  return value === 'edit' ? 'edit' : 'register';
}

export async function generateMetadata({
  searchParams,
}: StudioProfilePageProps): Promise<Metadata> {
  const params = await searchParams;
  const mode = resolveMode(params.mode);

  if (mode === 'edit') {
    return {
      title: '프로필 수정',
      description: '고객에게 보여질 디자이너 프로필을 수정하세요.',
    };
  }

  return {
    title: '프로필 등록',
    description: '고객에게 보여질 디자이너 프로필을 등록하세요.',
  };
}

export default async function StudioProfilePage({ searchParams }: StudioProfilePageProps) {
  const params = await searchParams;
  const mode = resolveMode(params.mode);

  return (
    <StudioShell active="profile" mobileTab="more">
      <ProfileForm mode={mode} />
    </StudioShell>
  );
}
