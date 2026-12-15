'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/icon';
import {
  RegionCityPicker,
  type RegionCity,
  type RegionSelection,
} from '@/components/designer-list/region-city-picker';
import { buildDesignersPath, type DesignerSort } from '@/lib/designer/search-params';

type HeroSearchProps = {
  initialQ?: string;
  initialRegionSido?: RegionCity | null;
  initialRegionSigungu?: string | null;
  currentSort?: DesignerSort;
};

export function HeroSearch({
  initialQ = '',
  initialRegionSido = null,
  initialRegionSigungu = null,
  currentSort = 'rating',
}: HeroSearchProps) {
  const router = useRouter();
  const [regionOpen, setRegionOpen] = useState(false);
  const [regionSido, setRegionSido] = useState<RegionCity | null>(initialRegionSido);
  const [regionSigungu, setRegionSigungu] = useState<string | null>(initialRegionSigungu);
  const [q, setQ] = useState(initialQ);

  const regionLabel = regionSido
    ? regionSigungu
      ? `${regionSido} ${regionSigungu}`
      : regionSido
    : '지역 선택';

  const navigate = (next: {
    q?: string;
    regionSido?: RegionCity | null;
    regionSigungu?: string | null;
  }) => {
    router.push(
      buildDesignersPath({
        q: next.q ?? q,
        regionSido: next.regionSido === undefined ? regionSido : next.regionSido,
        regionSigungu: next.regionSigungu === undefined ? regionSigungu : next.regionSigungu,
        sort: currentSort,
      }),
    );
  };

  const handleRegionConfirm = (selection: RegionSelection) => {
    setRegionSido(selection.city);
    setRegionSigungu(selection.district);
    navigate({
      regionSido: selection.city,
      regionSigungu: selection.district,
    });
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigate({ q });
  };

  return (
    <section className="flex w-full shrink-0 flex-col bg-hero px-5 py-5 lg:items-center lg:px-[76px] lg:pb-[30px] lg:pt-12 lg:text-center">
      <h1 className="text-[22px] font-normal leading-normal text-foreground lg:text-[42px]">
        <span className="lg:hidden">
          나에게 맞는
          <br />
          헤어디자이너를 찾아보세요.
        </span>
        <span className="hidden lg:inline">나에게 맞는 헤어디자이너를 찾아보세요.</span>
      </h1>
      <p className="mt-7 hidden text-lg text-muted lg:block">
        지역과 닉네임으로 디자이너를 찾아보세요.
      </p>

      <form
        className="mt-3.5 flex h-12 w-full items-center gap-2 rounded-3xl border border-border-soft bg-surface px-[14px] lg:mx-auto lg:mt-[42px] lg:h-[60px] lg:max-w-[920px] lg:gap-5 lg:rounded-[30px] lg:px-6"
        onSubmit={handleSearchSubmit}
      >
        <button
          type="button"
          className="flex max-w-[42%] shrink-0 items-center gap-1.5 lg:max-w-none lg:gap-2"
          onClick={() => setRegionOpen(true)}
        >
          <Icon src="/icons/map-pin.svg" width={18} height={18} />
          <span className="truncate text-sm text-foreground lg:text-[15px]">{regionLabel}</span>
          <Icon src="/icons/chevron-down.svg" width={14} height={14} />
        </button>

        <span className="h-5 w-px shrink-0 bg-border-soft lg:h-7" aria-hidden />

        <label className="flex min-w-0 flex-1 items-center gap-1.5 lg:gap-2">
          <Icon src="/icons/search-muted.svg" width={18} height={18} />
          <span className="sr-only">디자이너 검색</span>
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="디자이너 검색"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-placeholder lg:hidden"
          />
          <input
            type="search"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="디자이너를 검색해보세요"
            className="hidden w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-placeholder lg:block"
          />
        </label>

        <button
          type="submit"
          className="shrink-0 text-sm font-medium text-accent lg:rounded-[22px] lg:bg-accent lg:px-14 lg:py-3 lg:text-[15px] lg:text-white"
        >
          검색
        </button>
      </form>

      {regionOpen ? (
        <RegionCityPicker
          selectedCity={regionSido}
          selectedDistrict={regionSigungu}
          onClose={() => setRegionOpen(false)}
          onConfirm={handleRegionConfirm}
        />
      ) : null}
    </section>
  );
}
