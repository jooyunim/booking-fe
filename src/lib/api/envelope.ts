import { z } from 'zod';

const apiSuccessSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    code: z.string(),
    message: z.string(),
    data: dataSchema,
  });

const apiFailureSchema = z.object({
  success: z.literal(false),
  code: z.string(),
  message: z.string(),
});

type ApiSuccess<T> = {
  success: true;
  code: string;
  message: string;
  data: T;
};

type ApiFailure = z.infer<typeof apiFailureSchema>;

class ApiError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

// 성공 응답 전체(`data` 외 `nextCursor` 등 최상위 필드 포함)를 `envelopeSchema`로 파싱한다.
const parseApiEnvelope = async <T>(
  response: Response,
  envelopeSchema: z.ZodType<T>,
): Promise<T> => {
  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const failure = apiFailureSchema.safeParse(json);
    if (failure.success) {
      throw new ApiError(failure.data.code, failure.data.message, response.status);
    }
    throw new ApiError('INTERNAL_ERROR', '요청에 실패했습니다.', response.status);
  }

  const success = envelopeSchema.safeParse(json);
  if (!success.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return success.data;
};

const parseApiResponse = async <T>(response: Response, dataSchema: z.ZodType<T>): Promise<T> => {
  const envelope = await parseApiEnvelope(response, apiSuccessSchema(dataSchema));
  return envelope.data;
};

export { apiFailureSchema, apiSuccessSchema, ApiError, parseApiEnvelope, parseApiResponse };
export type { ApiSuccess, ApiFailure };
