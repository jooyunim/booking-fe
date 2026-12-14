import Link from 'next/link';
import type { ReactNode } from 'react';

type FooterVariant = 'default' | 'admin';

export type SiteFooterProps = {
  /** default: 클라이언트·디자이너. admin: 관리자(흰 바탕). */
  variant?: FooterVariant;
};

type FooterLinkItem = {
  label: string;
  href: string;
  prominent?: boolean;
};

const LINK_GROUPS: readonly {
  title: string;
  links: readonly FooterLinkItem[];
}[] = [
  {
    title: '서비스',
    links: [
      { label: '디자이너 찾기', href: '/designers' },
      { label: '스타일 둘러보기', href: '#' },
      { label: '예약 내역', href: '/reservations' },
    ],
  },
  {
    title: '고객지원',
    links: [
      { label: '공지사항', href: '#' },
      { label: '자주 묻는 질문', href: '#' },
      { label: '고객센터', href: '#' },
    ],
  },
  {
    title: '디자이너',
    links: [
      { label: '디자이너 입점', href: '#' },
      { label: '디자이너 센터', href: '#' },
    ],
  },
];

const LEGAL_LINKS: readonly FooterLinkItem[] = [
  { label: '이용약관', href: '#', prominent: true },
  { label: '개인정보처리방침', href: '#', prominent: true },
  { label: '고객센터', href: '#', prominent: false },
];

const COPYRIGHT = '© 2026 mood. All rights reserved.';

export function SiteFooter({ variant = 'default' }: SiteFooterProps) {
  if (variant === 'admin') {
    return <AdminFooter />;
  }

  return <DefaultFooter />;
}

function DefaultFooter() {
  return (
    <footer className="flex w-full shrink-0 flex-col items-center bg-footer px-5 py-9 md:px-14 md:py-14">
      <div className="flex w-full max-w-[1200px] flex-col gap-6 md:gap-9">
        <div className="flex flex-col gap-6 whitespace-nowrap md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2.5">
            <p className="text-[28px] font-bold leading-normal text-photo">mood.</p>
            <p className="text-[13px] font-normal leading-[1.6] text-hint">
              나에게 맞는 헤어디자이너를 찾고,
              <br />
              바로 예약하세요.
            </p>
          </div>

          <nav
            aria-label="푸터"
            className="flex w-full items-start justify-between text-[13px] leading-normal md:w-auto md:gap-20"
          >
            {LINK_GROUPS.map((group) => (
              <section
                key={group.title}
                className="flex min-w-0 flex-1 flex-col gap-3 md:flex-none"
              >
                <h2 className="font-bold text-photo">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <FooterAnchor href={link.href} className="font-normal text-toast-desc">
                        {link.label}
                      </FooterAnchor>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </nav>
        </div>

        <div className="h-px w-full bg-footer-divider" role="separator" />

        <div className="flex w-full flex-col items-start text-xs md:flex-row md:justify-between md:whitespace-nowrap">
          <div className="flex w-full flex-col gap-2 font-normal leading-[1.7] text-hint md:w-auto">
            <p>
              상호명 · 대표자 · 사업자등록번호 · 통신판매업 신고번호
              <br />
              서울특별시 (사업장 주소) · 고객센터 0000-0000 · help@mood.example
              <br />
              (예시 문구, 실제 정보로 교체)
            </p>
            <p className="leading-normal">{COPYRIGHT}</p>
          </div>
          <LegalLinks variant="default" />
        </div>
      </div>
    </footer>
  );
}

function AdminFooter() {
  return (
    <footer className="flex w-full shrink-0 flex-col-reverse items-center gap-2 border-t border-border bg-surface px-5 py-[18px] text-xs leading-normal md:flex-row md:justify-between md:gap-0 md:px-14 md:py-5">
      <p className="font-normal whitespace-nowrap text-hint">{COPYRIGHT}</p>
      <LegalLinks variant="admin" />
    </footer>
  );
}

function LegalLinks({ variant }: { variant: FooterVariant }) {
  const color = variant === 'admin' ? 'text-muted' : 'text-toast-desc';
  const gap = variant === 'admin' ? 'gap-4 md:gap-5' : 'gap-5';

  return (
    <nav aria-label="법적 고지" className={`flex items-start whitespace-nowrap ${gap} ${color}`}>
      {LEGAL_LINKS.map((link) => (
        <FooterAnchor
          key={link.label}
          href={link.href}
          className={legalWeight(variant, link.prominent === true)}
        >
          {link.label}
        </FooterAnchor>
      ))}
    </nav>
  );
}

function legalWeight(variant: FooterVariant, prominent: boolean): string {
  if (!prominent) {
    return 'font-normal';
  }

  return variant === 'admin' ? 'font-medium' : 'font-bold';
}

function FooterAnchor({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
