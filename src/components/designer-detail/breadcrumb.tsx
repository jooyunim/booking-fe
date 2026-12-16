import Link from 'next/link';

type BreadcrumbProps = {
  designerName: string;
};

export function Breadcrumb({ designerName }: BreadcrumbProps) {
  return (
    <nav aria-label="경로" className="text-[13px] text-muted">
      <ol className="flex items-center gap-1.5">
        <li>
          <Link href="/designers" className="hover:text-foreground">
            디자이너 찾기
          </Link>
        </li>
        <li aria-hidden className="select-none">
          ›
        </li>
        <li className="text-muted" aria-current="page">
          {designerName}
        </li>
      </ol>
    </nav>
  );
}
