import type { RegionCity } from '@/components/designer-list/region-data';
import { REGION_CITIES, REGION_DISTRICTS } from '@/components/designer-list/region-data';

type DesignerListSearchParams = {
  q?: string;
  regionSido?: RegionCity;
  regionSigungu?: string;
};

const isRegionSido = (value: string): value is RegionCity =>
  (REGION_CITIES as readonly string[]).includes(value);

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

  return {
    q,
    regionSido,
    regionSigungu,
  };
};

const buildDesignersPath = (params: {
  q?: string;
  regionSido?: string | null;
  regionSigungu?: string | null;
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
  const query = search.toString();
  return query ? `/designers?${query}` : '/designers';
};

export { parseDesignerListSearchParams, buildDesignersPath };
export type { DesignerListSearchParams };
