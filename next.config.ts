import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  async rewrites() {
    // App Router 페이지와 path가 겹치는 `/designers` 등은 그대로 rewrite하지 않는다.
    // `/auth/*`는 same-origin 프록시. `app/auth/continue` Route Handler는 filesystem이 우선한다.
    // 브라우저에서 부르는 공개 목록은 `/api/designers`로 받아 BE `/designers`에 보낸다 (무한 스크롤).
    return [
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`,
      },
      {
        source: '/api/designers',
        destination: `${backendUrl}/designers`,
      },
    ];
  },
};

export default nextConfig;
