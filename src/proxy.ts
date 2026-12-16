import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

// 라우트 그룹 `(private)` 아래 URL. 레이아웃은 클라이언트 이동 때 다시 실행되지 않으므로
// 여기서 매 요청(이동·prefetch 포함) access 쿠키 유무만 낙관적으로 확인한다. 실제 검증은 레이아웃·BE.
const PRIVATE_PATH_PREFIXES = ['/account', '/reservations', '/studio', '/notifications'];

const isPrivatePath = (pathname: string): boolean =>
  PRIVATE_PATH_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

export function middleware(request: NextRequest) {
  const pathname = `${request.nextUrl.pathname}${request.nextUrl.search}`;

  // refresh 쿠키는 `Path=/auth`라 여기선 보이지 않는다. continue에서 refresh 또는 로그인으로 보낸다.
  if (isPrivatePath(request.nextUrl.pathname) && !request.cookies.has('access_token')) {
    const continueUrl = new URL('/auth/continue', request.url);
    continueUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(continueUrl);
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
