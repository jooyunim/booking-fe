import { Icon } from '@/components/icon';

export type ServiceMenuItem = {
  id: string;
  name: string;
  duration: string;
  description?: string | null;
  price: string;
};

type ServiceMenuProps = {
  items: readonly ServiceMenuItem[];
};

export function ServiceMenu({ items }: ServiceMenuProps) {
  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <section
        aria-labelledby="service-menu-heading"
        className="flex w-full flex-col rounded-2xl border border-border bg-surface p-[18px] md:p-6"
      >
        <header className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 id="service-menu-heading" className="text-lg font-bold text-foreground">
              시술 메뉴 · 가격
            </h2>
            <span className="text-[13px] text-muted">{items.length}개</span>
          </div>
        </header>

        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">등록된 시술이 없습니다.</p>
        ) : (
          <ul>
            {items.map((item, index) => (
              <li key={item.id}>
                {index > 0 ? <div className="h-px w-full bg-border" aria-hidden /> : null}
                <article className="flex w-full items-center gap-3.5 py-3.5 md:py-[18px]">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-[15px] font-bold text-foreground md:text-base">
                        {item.name}
                      </h3>
                      <span className="rounded-[10px] bg-chip px-2 py-0.5 text-[11px] font-medium text-muted">
                        {item.duration}
                      </span>
                    </div>
                    {item.description ? (
                      <p className="text-[13px] text-muted">{item.description}</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-[15px] font-bold text-foreground md:text-[17px]">
                    {item.price}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="flex w-full items-center gap-2 rounded-xl bg-summary px-4 py-3 text-xs text-muted">
        <Icon src="/icons/info-16.svg" width={16} height={16} />
        <span>가격은 머리 길이와 모질에 따라 달라질 수 있어요. 노출 중인 시술만 보여요.</span>
      </p>
    </div>
  );
}
