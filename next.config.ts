import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  async rewrites() {
    // App Router 페이지와 path가 겹치는 `/designers` 등은 그대로 rewrite하지 않는다.
    // `/auth/*`는 same-origin 프록시. `app/auth/continue` Route Handler는 filesystem이 우선한다.
    // 브라우저에서 BE `/designers/*`를 호출할 때는 `/api/designers/*` prefix를 쓴다
    // (목록 무한 스크롤 `/api/designers`, 쿠키를 싣는 프로필 수정 등). `:path*`는 경로가 없을 때도 매칭된다.
    // `/notifications`도 알림 페이지와 겹치므로 브라우저에서는 `/api/notifications/*`로 호출한다.
    return [
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`,
      },
      {
        source: '/api/designers/:path*',
        destination: `${backendUrl}/designers/:path*`,
      },
      {
        source: '/api/notifications/:path*',
        destination: `${backendUrl}/notifications/:path*`,
      },
      {
        // `/reservations/*`는 FE 페이지와 겹쳐 `/api/reservations` prefix로 BE에 보낸다.
        source: '/api/reservations/:path*',
        destination: `${backendUrl}/reservations/:path*`,
      },
    ];
  },
};

export default nextConfig;
