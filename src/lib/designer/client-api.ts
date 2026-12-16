import { apiRequest } from '@/lib/api/client';
import { designerSchema, type CancelPolicy, type Designer } from '@/lib/designer/schema';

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

export { updateDesignerCancelPolicy };
export type { UpdateCancelPolicyBody };
