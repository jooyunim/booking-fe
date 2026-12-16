import { z } from 'zod';
import { cancelPolicySchema } from '@/lib/designer/schema';

const cancelPolicyFormSchema = z
  .object({
    cancelPolicy: cancelPolicySchema,
    cancelBeforeDays: z.number().int().positive().nullable(),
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
