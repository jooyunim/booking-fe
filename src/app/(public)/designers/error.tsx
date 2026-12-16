'use client';

import Link from 'next/link';

// 디자이너 목록·상세(레이아웃 포함)에서 BE 장애 등 예상하지 못한 오류가 나면 보여준다.
// `[id]/layout`의 오류는 같은 세그먼트 error 파일이 잡지 못해 상위인 여기에 둔다.
export default function DesignersError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center gap-4 px-5 py-20 text-center">
      <h1 className="text-lg font-bold text-foreground">디자이너 정보를 불러오지 못했어요.</h1>
      <p className="text-sm text-muted">잠시 후 다시 시도해 주세요.</p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="h-10 rounded-[20px] border border-border-soft bg-surface px-4 text-sm text-foreground"
          onClick={() => retry()}
        >
          다시 시도
        </button>
        <Link
          href="/designers"
          className="flex h-10 items-center rounded-[20px] bg-brand px-4 text-sm text-white"
        >
          디자이너 목록으로
        </Link>
      </div>
    </main>
  );
}
