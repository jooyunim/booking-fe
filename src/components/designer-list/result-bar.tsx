type ResultBarProps = {
  totalCount: number;
};

// 정렬 드롭다운은 BE `GET /designers`가 정렬을 지원할 때 다시 붙인다 (현재는 createdAt desc 고정).
export function ResultBar({ totalCount }: ResultBarProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <p className="text-sm font-medium text-foreground lg:text-[15px]">
        <span className="lg:hidden">총 {totalCount}명</span>
        <span className="hidden lg:inline">총 {totalCount}명의 디자이너가 검색되었어요.</span>
      </p>
    </div>
  );
}
