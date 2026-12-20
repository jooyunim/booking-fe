import { z } from 'zod';

const designerStatusSchema = z.enum(['ACTIVE', 'INACTIVE']);
const cancelPolicySchema = z.enum(['ALWAYS', 'BEFORE_DAYS', 'NO_REFUND', 'MANUAL']);

const designerSchema = z.object({
  id: z.string(),
  userId: z.string(),
  nickname: z.string(),
  description: z.string().nullable(),
  workplaceName: z.string().nullable(),
  address: z.string().nullable(),
  regionSido: z.string().nullable(),
  regionSigungu: z.string().nullable(),
  status: designerStatusSchema,
  minPrice: z.number().int().nonnegative().nullable(),
  cancelPolicy: cancelPolicySchema,
  cancelBeforeDays: z.number().int().positive().nullable(),
  cancelNotice: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
});

const designerListResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: z.array(designerSchema),
  nextCursor: z.string().nullable(),
  totalCount: z.number().int().nonnegative(),
});

const designerDetailResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: designerSchema,
});

const designerServiceSchema = z.object({
  id: z.string(),
  designerId: z.string(),
  name: z.string(),
  price: z.number().int().nonnegative(),
  durationMinutes: z.number().int().positive(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
});

const designerServiceListResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: z.array(designerServiceSchema),
});

const timeOfDaySchema = z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/);

const weeklyScheduleSchema = z.object({
  id: z.string(),
  designerId: z.string(),
  weekday: z.number().int().min(0).max(6),
  startTime: timeOfDaySchema,
  endTime: timeOfDaySchema,
});

const weeklyScheduleListResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: z.array(weeklyScheduleSchema),
});

const scheduleExceptionTypeSchema = z.enum(['CLOSED', 'CUSTOM_HOURS']);

const scheduleExceptionSchema = z.object({
  id: z.string(),
  designerId: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  type: scheduleExceptionTypeSchema,
  startTime: timeOfDaySchema.nullable(),
  endTime: timeOfDaySchema.nullable(),
  memo: z.string().nullable(),
});

const scheduleExceptionListResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: z.array(scheduleExceptionSchema),
});

/** `PATCH /designers/:id/status` 200 `data` (API_SPEC §2) */
const designerStatusUpdateSchema = z.object({
  designer: designerSchema,
  canceledReservationCount: z.number().int().nonnegative(),
});

type Designer = z.infer<typeof designerSchema>;
type DesignerStatus = z.infer<typeof designerStatusSchema>;
type DesignerStatusUpdate = z.infer<typeof designerStatusUpdateSchema>;
type CancelPolicy = z.infer<typeof cancelPolicySchema>;
type DesignerListResponse = z.infer<typeof designerListResponseSchema>;
type DesignerDetailResponse = z.infer<typeof designerDetailResponseSchema>;
type DesignerService = z.infer<typeof designerServiceSchema>;
type DesignerServiceListResponse = z.infer<typeof designerServiceListResponseSchema>;
type WeeklySchedule = z.infer<typeof weeklyScheduleSchema>;
type ScheduleException = z.infer<typeof scheduleExceptionSchema>;

export {
  designerSchema,
  designerListResponseSchema,
  designerDetailResponseSchema,
  designerServiceSchema,
  designerServiceListResponseSchema,
  weeklyScheduleSchema,
  weeklyScheduleListResponseSchema,
  scheduleExceptionSchema,
  scheduleExceptionListResponseSchema,
  designerStatusSchema,
  designerStatusUpdateSchema,
  cancelPolicySchema,
};
export type {
  Designer,
  DesignerStatus,
  DesignerStatusUpdate,
  CancelPolicy,
  DesignerListResponse,
  DesignerDetailResponse,
  DesignerService,
  DesignerServiceListResponse,
  WeeklySchedule,
  ScheduleException,
};
