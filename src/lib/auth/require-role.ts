import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth/session';
import type { PublicUser } from '@/lib/auth/types';

type Role = PublicUser['role'];

const HOME_BY_ROLE: Record<Role, string> = {
  CLIENT: '/designers',
  DESIGNER: '/studio/reservations',
  ADMIN: '/',
};

/**
 * 역할이 맞지 않으면 그 역할의 홈으로 보낸다. FE soft 가드이며 권한 SSOT는 BE다.
 * 미로그인·세션 오류는 상위 `(private)/layout`이 먼저 처리한다.
 */
const requireRole = async (role: Role): Promise<void> => {
  const session = await readSession();
  if (session.status === 'authenticated' && session.user.role !== role) {
    redirect(HOME_BY_ROLE[session.user.role]);
  }
};

export { requireRole };
