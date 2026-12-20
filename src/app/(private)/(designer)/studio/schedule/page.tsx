import type { Metadata } from 'next';
import { ActivityStatusModal } from '@/components/studio/activity-status-modal';
import { ActivityStatusSection } from '@/components/studio/activity-status-section';
import { ExceptionModal, type ExceptionModalMode } from '@/components/studio/exception-modal';
import { CancelPolicyForm } from '@/components/studio/cancel-policy-form';
import { ScheduleForm } from '@/components/studio/schedule-form';
import { StudioShell } from '@/components/studio/shell';
import { fetchMyDesigner } from '@/lib/designer/my-designer';
import type { Designer } from '@/lib/designer/schema';

type StudioSchedulePageProps = {
  searchParams: Promise<{
    policy?: string;
    time?: string;
    exception?: string;
    activity?: string;
  }>;
};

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
  const timeOpen = params.time === '1';
  const exceptionMode = resolveExceptionMode(params.exception);
  const activityOpen = params.activity === '1';

  // 본인 조회(`GET /designers/me`)라 활동 중지(`INACTIVE`) 중에도 불러온다. 공개 조회는 404 (OD-15).
  let designer: Designer | null = null;
  let designerError: string | null = null;
  try {
    designer = await fetchMyDesigner();
    if (!designer) {
      designerError = '디자이너 프로필이 없습니다.';
    }
  } catch {
    designerError = '활동 상태와 취소 정책을 불러오지 못했습니다.';
  }

  return (
    <>
      <StudioShell active="schedule" mobileTab="schedule">
        <ScheduleForm timeOpen={timeOpen} />
        {designer ? (
          <ActivityStatusSection
            status={designer.status}
            confirmHref="/studio/schedule?activity=1"
          />
        ) : null}
        {designer ? (
          <CancelPolicyForm
            designerId={designer.id}
            initialValues={{
              cancelPolicy: designer.cancelPolicy,
              cancelBeforeDays: designer.cancelBeforeDays,
              cancelNotice: designer.cancelNotice ?? '',
            }}
          />
        ) : null}
        {designerError ? (
          <p className="px-4 py-6 text-center text-sm text-muted md:px-0">{designerError}</p>
        ) : null}
      </StudioShell>

      {exceptionMode ? <ExceptionModal mode={exceptionMode} /> : null}
      {activityOpen && designer ? (
        <ActivityStatusModal
          designerId={designer.id}
          currentStatus={designer.status}
          closeHref="/studio/schedule"
        />
      ) : null}
    </>
  );
}
