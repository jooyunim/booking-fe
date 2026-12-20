import { cache } from 'react';
import { cookies } from 'next/headers';
import { ApiError } from '@/lib/api/envelope';
import { designerDetailResponseSchema, type Designer } from '@/lib/designer/schema';

// 서버(RSC) 전용. 쿠키(`next/headers`)를 쓰므로 클라이언트에서도 import되는 `api.ts`와 나눈다.

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

/**
 * 로그인한 디자이너 본인 프로필 (`GET /designers/me`). 공개 조회와 달리 `INACTIVE`여도 받는다 (OD-15).
 * 프로필이 없거나 삭제됐으면(`404 DESIGNER_NOT_FOUND`) `null`, 그 밖의 실패는 `ApiError`를 던진다.
 */
const fetchMyDesigner = cache(async (): Promise<Designer | null> => {
  const accessToken = (await cookies()).get('access_token')?.value;
  if (!accessToken) {
    throw new ApiError('UNAUTHORIZED', '로그인이 필요합니다.', 401);
  }

  let response: Response;
  try {
    response = await fetch(`${backendBaseUrl()}/designers/me`, {
      method: 'GET',
      headers: { Cookie: `access_token=${accessToken}` },
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('INTERNAL_ERROR', '디자이너 정보를 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    const code =
      typeof json === 'object' && json !== null && 'code' in json && typeof json.code === 'string'
        ? json.code
        : 'INTERNAL_ERROR';
    throw new ApiError(code, '디자이너 정보를 불러오지 못했습니다.', response.status);
  }

  const parsed = designerDetailResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }
  return parsed.data.data;
});

export { fetchMyDesigner };
