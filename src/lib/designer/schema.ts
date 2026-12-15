import { z } from 'zod';

const designerStatusSchema = z.enum(['ACTIVE', 'INACTIVE']);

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

type Designer = z.infer<typeof designerSchema>;
type DesignerListResponse = z.infer<typeof designerListResponseSchema>;

export { designerSchema, designerListResponseSchema, designerStatusSchema };
export type { Designer, DesignerListResponse };
