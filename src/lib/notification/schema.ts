import { z } from 'zod';

const notificationTypeSchema = z.enum([
  'GENERAL',
  'RESERVATION_REQUESTED',
  'RESERVED',
  'REJECTED',
  'UPDATED',
  'CANCELED',
  'REMINDER',
  'REVIEW_REQUEST',
  'REVIEW_CREATED',
]);

const notificationStatusSchema = z.enum(['READ', 'UNREAD']);

const notificationSchema = z.object({
  id: z.string(),
  recipientId: z.string(),
  notificationType: notificationTypeSchema,
  content: z.string().nullable(),
  reservationId: z.string().nullable(),
  status: notificationStatusSchema,
  createdAt: z.string(),
});

const notificationListResponseSchema = z.object({
  success: z.literal(true),
  code: z.string(),
  message: z.string(),
  data: z.array(notificationSchema),
  nextCursor: z.string().nullable(),
  unreadCount: z.number().int().nonnegative(),
});

const notificationReadAllSchema = z.object({
  updatedCount: z.number().int().nonnegative(),
});

type NotificationType = z.infer<typeof notificationTypeSchema>;
type NotificationStatus = z.infer<typeof notificationStatusSchema>;
type Notification = z.infer<typeof notificationSchema>;
type NotificationListResponse = z.infer<typeof notificationListResponseSchema>;
type NotificationReadAll = z.infer<typeof notificationReadAllSchema>;

export {
  notificationTypeSchema,
  notificationStatusSchema,
  notificationSchema,
  notificationListResponseSchema,
  notificationReadAllSchema,
};
export type {
  NotificationType,
  NotificationStatus,
  Notification,
  NotificationListResponse,
  NotificationReadAll,
};
