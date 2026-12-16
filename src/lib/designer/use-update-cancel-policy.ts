'use client';

import { useMutation } from '@tanstack/react-query';
import { updateDesignerCancelPolicy, type UpdateCancelPolicyBody } from '@/lib/designer/client-api';

const designerQueryKey = (designerId: string) => ['designers', designerId] as const;

const useUpdateCancelPolicy = (designerId: string) =>
  useMutation({
    mutationKey: [...designerQueryKey(designerId), 'cancel-policy'],
    mutationFn: (body: UpdateCancelPolicyBody) => updateDesignerCancelPolicy(designerId, body),
  });

export { designerQueryKey, useUpdateCancelPolicy };
