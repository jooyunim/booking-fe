const PHOTO_COUNT = 8;

export function PortfolioGrid() {
  return (
    <ul aria-label="포트폴리오" className="grid w-full grid-cols-2 gap-2.5 md:grid-cols-4">
      {Array.from({ length: PHOTO_COUNT }, (_, index) => (
        <li
          key={index}
          className="h-[170px] rounded-[10px] bg-photo md:h-[240px] md:rounded-lg"
          aria-hidden
        />
      ))}
    </ul>
  );
}
