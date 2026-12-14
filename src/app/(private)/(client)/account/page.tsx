import type { Metadata } from 'next';
import { AccountShell } from '@/components/account/shell';
import { ProfileView } from '@/components/account/profile-view';

export const metadata: Metadata = {
  title: '마이페이지',
  description: '프로필 정보를 확인하고 관리하세요.',
};

export default function AccountPage() {
  return (
    <AccountShell active="profile">
      <ProfileView />
    </AccountShell>
  );
}
