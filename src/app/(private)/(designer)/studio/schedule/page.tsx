import type { Metadata } from 'next';
import { ExceptionModal, type ExceptionModalMode } from '@/components/studio/exception-modal';
import { CancelPolicyForm } from '@/components/studio/cancel-policy-form';
import { ScheduleForm } from '@/components/studio/schedule-form';
import { StudioShell } from '@/components/studio/shell';
import { getSession } from '@/lib/auth/session';
import { fetchDesignerById } from '@/lib/designer/api';
import type { Designer } from '@/lib/designer/schema';

type StudioSchedulePageProps = {
  searchParams: Promise<{
    policy?: string;
    time?: string;
    exception?: string;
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
  const session = await getSession();
  const designerId = session?.designer?.id;

  let designer: Designer | null = null;
  let cancelPolicyError: string | null = null;

  if (!session) {
    cancelPolicyError = '취소 정책을 불러오려면 로그인이 필요합니다.';
  } else if (!designerId) {
    cancelPolicyError = '디자이너 프로필이 없습니다.';
  } else {
    try {
      designer = await fetchDesignerById(designerId);
    } catch {
      cancelPolicyError = '취소 정책을 불러오지 못했습니다.';
    }
  }

  return (
    <>
      <StudioShell active="schedule" mobileTab="schedule">
        <ScheduleForm timeOpen={timeOpen} />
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
        {cancelPolicyError ? (
          <p className="px-4 py-6 text-center text-sm text-muted md:px-0">{cancelPolicyError}</p>
        ) : null}
      </StudioShell>

      {exceptionMode ? <ExceptionModal mode={exceptionMode} /> : null}
    </>
  );
}
