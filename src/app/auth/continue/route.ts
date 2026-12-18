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

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const nextPath = safeNextPath(requestUrl.searchParams.get('next'));
  const loginUrl = new URL('/login', requestUrl.origin);
  loginUrl.searchParams.set('next', nextPath);

  const cookieStore = await cookies();
  const accessToken = cookieStore.get('access_token')?.value;
  const refreshToken = cookieStore.get('refresh_token')?.value;

  // private 레이아웃과 같은 기준(`fetchSession`)으로 판단해야 서로 다시 보내는 루프가 생기지 않는다.
  const session = await fetchSession(accessToken);
  if (session.status !== 'unauthenticated') {
    // `unavailable`이면 next로 보내 레이아웃이 에러로 끝낸다(재인증해도 해결되지 않음).
    return NextResponse.redirect(new URL(nextPath, requestUrl.origin));
  }

  if (!refreshToken) {
    return NextResponse.redirect(loginUrl);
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
      return NextResponse.redirect(loginUrl);
    }

    const redirectResponse = NextResponse.redirect(new URL(nextPath, requestUrl.origin));
    appendUpstreamCookies(redirectResponse, refreshResponse);
    return redirectResponse;
  } catch {
    return NextResponse.redirect(loginUrl);
  }
}
