import type { NextConfig } from 'next';

const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:4000';

const nextConfig: NextConfig = {
  async rewrites() {
    // App Router 페이지와 path가 겹치는 `/designers` 등은 rewrite하지 않는다.
    // `/auth/*`만 same-origin 프록시. `app/auth/continue` Route Handler는 filesystem이 우선한다.
    return [
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;
