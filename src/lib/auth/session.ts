import { cache } from 'react';
import { cookies } from 'next/headers';
import { publicUserSchema, type PublicUser } from '@/lib/auth/types';

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

/**
 * - `authenticated`: `/auth/me` 200 + 응답 스키마 통과
 * - `unauthenticated`: 토큰 없음 또는 401 → refresh/로그인으로 보낸다
 * - `unavailable`: BE 오류·네트워크 실패·응답 형식 불일치 → 다시 인증해도 해결되지 않으므로 리다이렉트하지 않는다
 */
type SessionResult =
  | { status: 'authenticated'; user: PublicUser }
  | { status: 'unauthenticated' }
  | { status: 'unavailable' };

const fetchSession = async (accessToken: string | undefined): Promise<SessionResult> => {
  if (!accessToken) {
    return { status: 'unauthenticated' };
  }

  try {
    const response = await fetch(`${backendBaseUrl()}/auth/me`, {
      method: 'GET',
      headers: {
        Cookie: `access_token=${accessToken}`,
      },
      cache: 'no-store',
    });

    if (response.status === 401) {
      return { status: 'unauthenticated' };
    }
    if (!response.ok) {
      return { status: 'unavailable' };
    }

    const json: unknown = await response.json();
    if (typeof json !== 'object' || json === null || !('data' in json)) {
      return { status: 'unavailable' };
    }

    const parsed = publicUserSchema.safeParse(json.data);
    return parsed.success
      ? { status: 'authenticated', user: parsed.data }
      : { status: 'unavailable' };
  } catch {
    return { status: 'unavailable' };
  }
};

/** 요청 단위로 한 번만 `/auth/me`를 호출한다 (레이아웃 여러 단계에서 재사용). */
const readSession = cache(async (): Promise<SessionResult> => {
  const cookieStore = await cookies();
  return fetchSession(cookieStore.get('access_token')?.value);
});

const getSession = async (): Promise<PublicUser | null> => {
  const result = await readSession();
  return result.status === 'authenticated' ? result.user : null;
};

export { fetchSession, getSession, readSession };
export type { SessionResult };
