import type { Metadata } from 'next';
import { AccountShell } from '@/components/account/shell';
import { ProfileEdit } from '@/components/account/profile-edit';

export const metadata: Metadata = {
  title: '프로필 수정',
  description: '프로필 정보를 수정하세요.',
};

export default function AccountProfileEditPage() {
  return (
    <AccountShell active="profile">
      <ProfileEdit />
    </AccountShell>
  );
}
