import type { RegionCity } from '@/components/designer-list/region-data';
import { REGION_CITIES, REGION_DISTRICTS } from '@/components/designer-list/region-data';

const DESIGNER_SORT_VALUES = ['rating', 'reviewCount', 'reservationCount'] as const;

type DesignerSort = (typeof DESIGNER_SORT_VALUES)[number];

type DesignerListSearchParams = {
  q?: string;
  regionSido?: RegionCity;
  regionSigungu?: string;
  sort: DesignerSort;
};

const isRegionSido = (value: string): value is RegionCity =>
  (REGION_CITIES as readonly string[]).includes(value);

const isDesignerSort = (value: string): value is DesignerSort =>
  (DESIGNER_SORT_VALUES as readonly string[]).includes(value);

const isRegionSigungu = (sido: RegionCity, value: string): boolean =>
  (REGION_DISTRICTS[sido] as readonly string[]).includes(value);

const parseDesignerListSearchParams = (
  params: Record<string, string | string[] | undefined>,
): DesignerListSearchParams => {
  const qRaw = params.q;
  const qValue = Array.isArray(qRaw) ? qRaw[0] : qRaw;
  const q = qValue?.trim() ? qValue.trim() : undefined;

  const sidoRaw = params.regionSido;
  const sidoValue = Array.isArray(sidoRaw) ? sidoRaw[0] : sidoRaw;
  const regionSido = sidoValue && isRegionSido(sidoValue) ? sidoValue : undefined;

  const sigunguRaw = params.regionSigungu;
  const sigunguValue = Array.isArray(sigunguRaw) ? sigunguRaw[0] : sigunguRaw;
  const regionSigungu =
    regionSido && sigunguValue?.trim() && isRegionSigungu(regionSido, sigunguValue.trim())
      ? sigunguValue.trim()
      : undefined;

  const sortRaw = params.sort;
  const sortValue = Array.isArray(sortRaw) ? sortRaw[0] : sortRaw;
  const sort = sortValue && isDesignerSort(sortValue) ? sortValue : 'rating';

  return {
    q,
    regionSido,
    regionSigungu,
    sort,
  };
};

const buildDesignersPath = (params: {
  q?: string;
  regionSido?: string | null;
  regionSigungu?: string | null;
  sort?: DesignerSort;
}): string => {
  const search = new URLSearchParams();
  if (params.q?.trim()) {
    search.set('q', params.q.trim());
  }
  if (params.regionSido) {
    search.set('regionSido', params.regionSido);
  }
  if (params.regionSido && params.regionSigungu) {
    search.set('regionSigungu', params.regionSigungu);
  }
  if (params.sort && params.sort !== 'rating') {
    search.set('sort', params.sort);
  }
  const query = search.toString();
  return query ? `/designers?${query}` : '/designers';
};

export { DESIGNER_SORT_VALUES, parseDesignerListSearchParams, buildDesignersPath };
export type { DesignerSort, DesignerListSearchParams };
