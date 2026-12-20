'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { meQueryKey } from '@/lib/auth/use-me';
import { updateDesignerStatus } from '@/lib/designer/client-api';
import type { DesignerStatus } from '@/lib/designer/schema';
import { designerQueryKey } from '@/lib/designer/use-update-cancel-policy';
import { reservationKeys } from '@/lib/reservation/queries';

// 활동 중지 시 시작 전 예약이 취소되고, `/auth/me`의 `designer.status`도 바뀌므로 함께 다시 불러온다.
const useUpdateDesignerStatus = (designerId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [...designerQueryKey(designerId), 'status'],
    mutationFn: (status: DesignerStatus) => updateDesignerStatus(designerId, status),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: reservationKeys.designer(designerId) }),
        queryClient.invalidateQueries({ queryKey: meQueryKey }),
      ]),
  });
};

export { useUpdateDesignerStatus };
