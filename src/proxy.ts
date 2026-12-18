import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

// 라우트 그룹 `(private)` 아래 URL. 레이아웃은 클라이언트 이동 때 다시 실행되지 않으므로
// 여기서 매 요청(이동·prefetch 포함) access 쿠키 유무만 낙관적으로 확인한다. 실제 검증은 레이아웃·BE.
const PRIVATE_PATH_PREFIXES = ['/account', '/reservations', '/studio', '/notifications'];

// BE로 rewrite되는 경로. 브라우저 API 호출은 401일 때 `lib/api/client.ts`가 갱신하고,
// `/auth/*`에서 갱신하면 refresh 요청 자체·continue와 겹친다.
const SKIP_REFRESH_PATH_PREFIXES = ['/auth', '/api'];

const ACCESS_COOKIE = 'access_token';
const REFRESH_COOKIE = 'refresh_token';

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

const matchesPrefix = (pathname: string, prefixes: string[]): boolean =>
  prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

type RefreshResult =
  | { status: 'refreshed'; setCookies: string[]; accessToken: string; refreshToken: string }
  /** refresh 토큰이 만료·폐기됨 (401) */
  | { status: 'rejected' }
  /** BE 오류·네트워크 실패 → 이번 요청만 갱신 없이 진행 */
  | { status: 'failed' };

/** Set-Cookie 목록에서 실제로 발급된 값을 찾는다 (예전 경로 정리용 빈 값은 건너뛴다). */
const findIssuedCookie = (setCookies: string[], name: string): string | undefined => {
  for (const cookie of setCookies) {
    if (!cookie.startsWith(`${name}=`)) {
      continue;
    }
    const value = cookie.slice(name.length + 1).split(';')[0];
    if (value) {
      return value;
    }
  }
  return undefined;
};

const refreshTokens = async (refreshToken: string): Promise<RefreshResult> => {
  try {
    const response = await fetch(`${backendBaseUrl()}/auth/refresh`, {
      method: 'POST',
      headers: { Cookie: `${REFRESH_COOKIE}=${refreshToken}` },
      cache: 'no-store',
    });
    if (response.status === 401) {
      return { status: 'rejected' };
    }
    if (!response.ok) {
      return { status: 'failed' };
    }

    const setCookies = response.headers.getSetCookie();
    const accessToken = findIssuedCookie(setCookies, ACCESS_COOKIE);
    const nextRefreshToken = findIssuedCookie(setCookies, REFRESH_COOKIE);
    if (!accessToken || !nextRefreshToken) {
      return { status: 'failed' };
    }
    return { status: 'refreshed', setCookies, accessToken, refreshToken: nextRefreshToken };
  } catch {
    return { status: 'failed' };
  }
};

export async function proxy(request: NextRequest) {
  const { pathname: path, search } = request.nextUrl;
  const pathname = `${path}${search}`;
  const isPrivatePath = matchesPrefix(path, PRIVATE_PATH_PREFIXES);
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

  let hasAccess = request.cookies.has(ACCESS_COOKIE);
  let responseSetCookies: string[] = [];

  // access가 만료됐으면 렌더링 전에 여기서 바로 갱신한다 (리다이렉트 없음).
  // 새 토큰은 ① 이번 요청의 Cookie(서버 렌더링의 `getSession`)와 ② 응답 Set-Cookie(브라우저 저장)에 함께 넣는다.
  // 여러 요청이 같은 refresh로 동시에 갱신해도 BE 로테이션 유예(10초)로 모두 성공한다.
  if (
    !hasAccess &&
    refreshToken &&
    request.method === 'GET' &&
    !matchesPrefix(path, SKIP_REFRESH_PATH_PREFIXES)
  ) {
    const result = await refreshTokens(refreshToken);
    if (result.status === 'refreshed') {
      request.cookies.set(ACCESS_COOKIE, result.accessToken);
      request.cookies.set(REFRESH_COOKIE, result.refreshToken);
      responseSetCookies = result.setCookies;
      hasAccess = true;
    } else if (result.status === 'rejected' && !isPrivatePath) {
      // 쓸 수 없는 refresh 쿠키를 지워 이후 요청마다 갱신을 다시 시도하지 않게 한다.
      // private은 아래 continue → 로그인 흐름이 처리한다.
      responseSetCookies = [`${REFRESH_COOKIE}=; Path=/; Max-Age=0`];
    }
  }

  if (!hasAccess && isPrivatePath) {
    // refresh가 없거나 갱신에 실패했다. continue에서 다시 시도하거나 로그인으로 보낸다.
    const continueUrl = new URL('/auth/continue', request.url);
    continueUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(continueUrl);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
  for (const cookie of responseSetCookies) {
    response.headers.append('Set-Cookie', cookie);
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons/).*)'],
};
