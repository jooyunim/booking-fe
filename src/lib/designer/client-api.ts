import { apiRequest } from '@/lib/api/client';
import {
  designerSchema,
  designerStatusUpdateSchema,
  type CancelPolicy,
  type Designer,
  type DesignerStatus,
  type DesignerStatusUpdate,
} from '@/lib/designer/schema';

// 브라우저에서 쿠키를 실어 BE `/designers/*`를 호출한다 (`next.config.ts`의 `/api/designers` rewrite).

type UpdateCancelPolicyBody = {
  cancelPolicy: CancelPolicy;
  cancelBeforeDays: number | null;
  cancelNotice: string | null;
};

const updateDesignerCancelPolicy = (
  designerId: string,
  body: UpdateCancelPolicyBody,
): Promise<Designer> =>
  apiRequest(`/api/designers/${encodeURIComponent(designerId)}`, designerSchema, {
    method: 'PATCH',
    body,
  });

/** 활동 상태 전환. `INACTIVE`면 BE가 시작 전 예약을 일괄 취소한다 (OD-15). */
const updateDesignerStatus = (
  designerId: string,
  status: DesignerStatus,
): Promise<DesignerStatusUpdate> =>
  apiRequest(
    `/api/designers/${encodeURIComponent(designerId)}/status`,
    designerStatusUpdateSchema,
    { method: 'PATCH', body: { status } },
  );

export { updateDesignerCancelPolicy, updateDesignerStatus };
export type { UpdateCancelPolicyBody };
