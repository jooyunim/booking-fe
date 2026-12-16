import type { Metadata } from 'next';
import { StatsPanel } from '@/components/studio/stats-panel';
import { StudioShell } from '@/components/studio/shell';

export const metadata: Metadata = {
  title: '통계',
  description: '월별·시술별 예약 통계를 확인하세요.',
};

export default function StudioStatsPage() {
  return (
    <StudioShell active="stats" mobileTab="more">
      <StatsPanel />
    </StudioShell>
  );
}
