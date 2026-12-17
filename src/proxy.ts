import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

// 라우트 그룹 `(private)` 아래 URL. 레이아웃은 클라이언트 이동 때 다시 실행되지 않으므로
// 여기서 매 요청(이동·prefetch 포함) access 쿠키 유무만 낙관적으로 확인한다. 실제 검증은 레이아웃·BE.
const PRIVATE_PATH_PREFIXES = ['/account', '/reservations', '/studio', '/notifications'];

// BE로 rewrite되는 경로와 갱신 Route Handler 자신. 여기서 갱신 리다이렉트를 하면 API 응답이 깨지거나 루프가 생긴다.
const NO_REFRESH_PATH_PREFIXES = ['/auth', '/api'];

const ACCESS_COOKIE = 'access_token';
// BE가 로그인·갱신 시 심는 로그인 표시 (`Path=/`). refresh 쿠키는 `Path=/auth`라 여기선 보이지 않는다.
const SESSION_HINT_COOKIE = 'session_hint';

const matchesPrefix = (pathname: string, prefixes: string[]): boolean =>
  prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

const redirectToContinue = (request: NextRequest, nextPath: string, silent: boolean) => {
  const continueUrl = new URL('/auth/continue', request.url);
  continueUrl.searchParams.set('next', nextPath);
  if (silent) {
    continueUrl.searchParams.set('silent', '1');
  }
  return NextResponse.redirect(continueUrl);
};

export function proxy(request: NextRequest) {
  const { pathname: path, search } = request.nextUrl;
  const pathname = `${path}${search}`;
  const hasAccess = request.cookies.has(ACCESS_COOKIE);

  if (!hasAccess && matchesPrefix(path, PRIVATE_PATH_PREFIXES)) {
    // continue에서 refresh 또는 로그인으로 보낸다.
    return redirectToContinue(request, pathname, false);
  }

  // 공개 페이지: access가 만료됐어도 로그인 표시가 있으면 먼저 갱신해 헤더가 비로그인으로 그려지지 않게 한다.
  // 갱신에 실패하면 continue가 표시를 지우고 비로그인으로 원래 페이지에 돌려보낸다 (silent).
  if (
    !hasAccess &&
    request.method === 'GET' &&
    request.cookies.has(SESSION_HINT_COOKIE) &&
    !matchesPrefix(path, NO_REFRESH_PATH_PREFIXES)
  ) {
    return redirectToContinue(request, pathname, true);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons/).*)'],
};
