import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { safeNextPath } from '@/lib/auth/safe-next-path';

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

  if (accessToken) {
    try {
      const meResponse = await fetch(`${backendBaseUrl()}/auth/me`, {
        method: 'GET',
        headers: {
          Cookie: `access_token=${accessToken}`,
        },
        cache: 'no-store',
      });

      if (meResponse.ok) {
        return NextResponse.redirect(new URL(nextPath, requestUrl.origin));
      }
    } catch {
      // fall through to refresh
    }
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
