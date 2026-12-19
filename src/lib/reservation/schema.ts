import { z } from 'zod';

// BE 예약 응답 (`be/docs/API_SPEC.md` §3 예약 응답). 결제 도입 전에는 PENDING·REJECTED가 나오지 않는다.
const reservationStatusSchema = z.enum([
  'PENDING',
  'RESERVED',
  'REJECTED',
  'COMPLETED',
  'NO_SHOW',
  'CANCELED',
]);

/** 요청사항 최대 길이 (BE `createReservationBodySchema`와 같다). */
const REQUEST_MESSAGE_MAX_LENGTH = 1000;

const reservationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  designerId: z.string(),
  serviceId: z.string(),
  startAt: z.string(),
  endAt: z.string(),
  reservationStatus: reservationStatusSchema,
  requestMessage: z.string().nullable(),
  priceSnapshot: z.number().int().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  service: z.object({
    id: z.string(),
    name: z.string(),
    price: z.number().int(),
    durationMinutes: z.number().int().positive(),
  }),
  designer: z.object({
    id: z.string(),
    userId: z.string(),
    nickname: z.string(),
    workplaceName: z.string().nullable(),
    regionSido: z.string().nullable(),
    regionSigungu: z.string().nullable(),
    address: z.string().nullable(),
    status: z.string(),
  }),
  client: z.object({
    name: z.string(),
  }),
});

const reservationListSchema = z.array(reservationSchema);

const availableTimeSchema = z.object({
  time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/),
  startAt: z.string(),
  endAt: z.string(),
  available: z.boolean(),
});

const availableTimesSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  serviceId: z.string(),
  durationMinutes: z.number().int().positive(),
  times: z.array(availableTimeSchema),
});

type ReservationStatus = z.infer<typeof reservationStatusSchema>;
type Reservation = z.infer<typeof reservationSchema>;
type AvailableTime = z.infer<typeof availableTimeSchema>;
type AvailableTimes = z.infer<typeof availableTimesSchema>;

type CreateReservationBody = {
  designerId: number;
  serviceId: number;
  startAt: string;
  requestMessage?: string;
};

export {
  REQUEST_MESSAGE_MAX_LENGTH,
  reservationStatusSchema,
  reservationSchema,
  reservationListSchema,
  availableTimeSchema,
  availableTimesSchema,
};
export type {
  ReservationStatus,
  Reservation,
  AvailableTime,
  AvailableTimes,
  CreateReservationBody,
};
