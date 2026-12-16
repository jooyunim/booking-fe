import { z } from 'zod';

const designerStatusSchema = z.enum(['ACTIVE', 'INACTIVE']);

const publicUserSchema = z.object({
  id: z.string(),
  email: z.string(),
  name: z.string(),
  nickname: z.string(),
  phoneNumber: z.string().nullable(),
  description: z.string().nullable(),
  role: z.enum(['CLIENT', 'DESIGNER', 'ADMIN']),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  suspendedAt: z.string().nullable(),
  suspendedReason: z.string().nullable(),
  designer: z
    .object({
      id: z.string(),
      nickname: z.string(),
      status: designerStatusSchema,
      deletedAt: z.string().nullable(),
    })
    .nullable(),
});

type PublicUser = z.infer<typeof publicUserSchema>;

export { publicUserSchema };
export type { PublicUser };
