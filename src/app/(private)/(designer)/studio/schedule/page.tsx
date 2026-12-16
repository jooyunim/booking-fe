import type { Metadata } from 'next';
import { ExceptionModal, type ExceptionModalMode } from '@/components/studio/exception-modal';
import { ScheduleForm, type CancelPolicyId } from '@/components/studio/schedule-form';
import { StudioShell } from '@/components/studio/shell';

type StudioSchedulePageProps = {
  searchParams: Promise<{
    policy?: string;
    time?: string;
    exception?: string;
  }>;
};

function resolvePolicy(value: string | undefined): CancelPolicyId {
  if (value === 'manual') return 'MANUAL';
  if (value === 'always') return 'ALWAYS';
  if (value === 'no-refund') return 'NO_REFUND';
  return 'BEFORE_DAYS';
}

function resolveExceptionMode(value: string | undefined): ExceptionModalMode | null {
  if (value === 'edit') return 'edit';
  if (value === 'create' || value === '1') return 'create';
  return null;
}

export const metadata: Metadata = {
  title: '스케줄 관리',
  description: '주간 영업, 예외일과 취소 정책을 설정하세요.',
};

export default async function StudioSchedulePage({ searchParams }: StudioSchedulePageProps) {
  const params = await searchParams;
  const selectedPolicy = resolvePolicy(params.policy);
  const timeOpen = params.time === '1';
  const exceptionMode = resolveExceptionMode(params.exception);

  return (
    <>
      <StudioShell active="schedule" mobileTab="schedule">
        <ScheduleForm selectedPolicy={selectedPolicy} timeOpen={timeOpen} />
      </StudioShell>

      {exceptionMode ? <ExceptionModal mode={exceptionMode} /> : null}
    </>
  );
}
