import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { safeNextPath } from '@/lib/auth/safe-next-path';
import { fetchSession } from '@/lib/auth/session';

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

const appendUpstreamCookies = (response: NextResponse, upstream: Response): void => {
  const setCookies =
    typeof upstream.headers.getSetCookie === 'function' ? upstream.headers.getSetCookie() : [];

  for (const cookie of setCookies) {
    response.headers.append('Set-Cookie', cookie);
  }
};

const SESSION_HINT_COOKIE = 'session_hint';

/**
 * 갱신 실패 시 이동. 로그인 표시(`session_hint`)를 지워 proxy가 다시 이곳으로 보내는 루프를 막는다.
 * - silent(공개 페이지): 비로그인으로 원래 페이지에 돌려보낸다
 * - 그 외(private): 로그인 화면으로 보낸다
 */
const redirectAfterFailure = (target: URL): NextResponse => {
  const response = NextResponse.redirect(target);
  response.cookies.set(SESSION_HINT_COOKIE, '', { path: '/', maxAge: 0 });
  return response;
};

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const nextPath = safeNextPath(requestUrl.searchParams.get('next'));
  const nextUrl = new URL(nextPath, requestUrl.origin);
  const loginUrl = new URL('/login', requestUrl.origin);
  loginUrl.searchParams.set('next', nextPath);
  const failureUrl = requestUrl.searchParams.get('silent') === '1' ? nextUrl : loginUrl;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('access_token')?.value;
  const refreshToken = cookieStore.get('refresh_token')?.value;

  // private 레이아웃과 같은 기준(`fetchSession`)으로 판단해야 서로 다시 보내는 루프가 생기지 않는다.
  const session = await fetchSession(accessToken);
  if (session.status !== 'unauthenticated') {
    // `unavailable`이면 next로 보내 레이아웃이 에러로 끝낸다(재인증해도 해결되지 않음).
    return NextResponse.redirect(nextUrl);
  }

  if (!refreshToken) {
    return redirectAfterFailure(failureUrl);
  }

  try {
    const refreshResponse = await fetch(`${backendBaseUrl()}/auth/refresh`, {
      method: 'POST',
      headers: {
        Cookie: `refresh_token=${refreshToken}`,
      },
      cache: 'no-store',
    });

    if (!refreshResponse.ok) {
      return redirectAfterFailure(failureUrl);
    }

    const redirectResponse = NextResponse.redirect(nextUrl);
    appendUpstreamCookies(redirectResponse, refreshResponse);
    return redirectResponse;
  } catch {
    return redirectAfterFailure(failureUrl);
  }
}
