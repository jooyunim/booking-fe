'use client';

import { usePathname } from 'next/navigation';
import { StudioMobileHeader, type StudioMobileHeaderProps } from '@/components/studio/header';

const HUB_HEADERS: Record<string, StudioMobileHeaderProps> = {
  '/studio/reservations': {
    title: '예약 관리',
    titleId: 'studio-reservations-heading-mobile',
  },
  '/studio/services': {
    title: '시술 관리',
    titleId: 'studio-services-heading-mobile',
  },
  '/studio/schedule': {
    title: '스케줄 관리',
    titleId: 'studio-schedule-heading-mobile',
  },
  '/studio/reviews': {
    title: '리뷰 확인',
    titleId: 'studio-reviews-heading-mobile',
  },
  '/studio/stats': {
    title: '통계',
    titleId: 'studio-stats-heading-mobile',
  },
  '/studio/more': {
    title: '더보기',
    titleId: 'studio-more-heading-mobile',
  },
  '/studio/profile': {
    title: '프로필',
    showBack: true,
  },
  '/studio/notifications': {
    title: '알림',
    backHref: '/studio/reservations',
  },
  '/studio/services/new': {
    title: '시술 추가',
    backHref: '/studio/services',
  },
};

function resolveStudioMobileHeader(pathname: string): StudioMobileHeaderProps {
  const hub = HUB_HEADERS[pathname];
  if (hub) return hub;

  if (/^\/studio\/services\/[^/]+\/edit$/.test(pathname)) {
    return {
      title: '시술 수정',
      backHref: '/studio/services',
    };
  }

  return {
    title: '디자이너 센터',
  };
}

export function StudioMobileHeaderFromPath() {
  const pathname = usePathname();
  const props = resolveStudioMobileHeader(pathname);

  return <StudioMobileHeader {...props} />;
}
