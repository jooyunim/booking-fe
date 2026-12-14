import type { Metadata } from 'next';
import { MorePanel } from '@/components/studio/more-panel';
import { StudioShell } from '@/components/studio/shell';

export const metadata: Metadata = {
  title: '더보기',
  description: '프로필과 통계 등 추가 메뉴를 확인하세요.',
};

export default function StudioMorePage() {
  return (
    <StudioShell active="profile" mobileTab="more">
      <MorePanel />
    </StudioShell>
  );
}
