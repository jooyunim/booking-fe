import { z } from 'zod';
import { REQUEST_MESSAGE_MAX_LENGTH } from '@/lib/reservation/schema';

const reservationFormSchema = z.object({
  serviceId: z.string().min(1, { error: '시술을 선택해 주세요.' }),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { error: '날짜를 선택해 주세요.' }),
  /** 선택한 시간의 ISO(UTC) 시작 시각 (available-times `startAt`) */
  startAt: z.string().min(1, { error: '시간을 선택해 주세요.' }),
  requestMessage: z.string().max(REQUEST_MESSAGE_MAX_LENGTH, {
    error: `요청사항은 ${String(REQUEST_MESSAGE_MAX_LENGTH)}자 이하로 적어 주세요.`,
  }),
});

type ReservationFormValues = z.infer<typeof reservationFormSchema>;

export { reservationFormSchema };
export type { ReservationFormValues };
