import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  async rewrites() {
    // App Router 페이지와 path가 겹치는 `/designers` 등은 그대로 rewrite하지 않는다.
    // `/auth/*`는 same-origin 프록시. `app/auth/continue` Route Handler는 filesystem이 우선한다.
    // 클라이언트에서 쿠키를 실어 BE `/designers/*`를 호출할 때는 `/api/designers/*` prefix를 쓴다.
    return [
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`,
      },
      {
        source: '/api/designers/:path*',
        destination: `${backendUrl}/designers/:path*`,
      },
    ];
  },
};

export default nextConfig;
