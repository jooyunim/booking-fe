import type { ReactNode } from 'react';
import { requireRole } from '@/lib/auth/require-role';

export default async function DesignerLayout({ children }: { children: ReactNode }) {
  await requireRole('DESIGNER');
  return children;
}
