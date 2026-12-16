import { z } from 'zod';
import { cancelPolicySchema } from '@/lib/designer/schema';

const cancelPolicyFormSchema = z
  .object({
    cancelPolicy: cancelPolicySchema,
    // BE 범위와 같다 (1~14일, OD-14). 예전에 저장된 범위 밖 값은 다시 선택하게 한다.
    cancelBeforeDays: z
      .number()
      .int()
      .min(1, { error: '취소 가능 기한은 1일 ~ 14일 중에서 선택해 주세요.' })
      .max(14, { error: '취소 가능 기한은 1일 ~ 14일 중에서 선택해 주세요.' })
      .nullable(),
    cancelNotice: z.string().max(500, { error: '안내 문구는 500자 이하여야 합니다.' }),
  })
  .superRefine((value, ctx) => {
    if (value.cancelPolicy === 'BEFORE_DAYS' && value.cancelBeforeDays == null) {
      ctx.addIssue({
        code: 'custom',
        path: ['cancelBeforeDays'],
        message: '취소 가능 기한을 선택해 주세요.',
      });
    }
  });

type CancelPolicyFormValues = z.infer<typeof cancelPolicyFormSchema>;

export { cancelPolicyFormSchema };
export type { CancelPolicyFormValues };
