import { ApiError } from '@/lib/api/envelope';
import { designerListResponseSchema, type Designer } from '@/lib/designer/schema';

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

type FetchDesignerListParams = {
  limit?: number;
  cursor?: string;
  q?: string;
  regionSido?: string;
  regionSigungu?: string;
};

type DesignerListResult = {
  data: Designer[];
  nextCursor: string | null;
  totalCount: number;
};

const buildDesignerListSearch = (params: FetchDesignerListParams): URLSearchParams => {
  const search = new URLSearchParams();
  search.set('limit', String(params.limit ?? 20));
  if (params.cursor) {
    search.set('cursor', params.cursor);
  }
  if (params.q) {
    search.set('q', params.q);
  }
  if (params.regionSido) {
    search.set('regionSido', params.regionSido);
  }
  if (params.regionSigungu) {
    search.set('regionSigungu', params.regionSigungu);
  }
  return search;
};

const requestDesignerList = async (url: string): Promise<DesignerListResult> => {
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('INTERNAL_ERROR', '디자이너 목록을 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const code =
      typeof json === 'object' && json !== null && 'code' in json && typeof json.code === 'string'
        ? json.code
        : 'INTERNAL_ERROR';
    const message =
      typeof json === 'object' &&
      json !== null &&
      'message' in json &&
      typeof json.message === 'string'
        ? json.message
        : '디자이너 목록을 불러오지 못했습니다.';
    throw new ApiError(code, message, response.status);
  }

  const parsed = designerListResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return {
    data: parsed.data.data,
    nextCursor: parsed.data.nextCursor,
    totalCount: parsed.data.totalCount,
  };
};

/** 서버(RSC)에서 BE를 직접 호출한다. */
const fetchDesignerList = async (
  params: FetchDesignerListParams = {},
): Promise<DesignerListResult> =>
  requestDesignerList(
    `${backendBaseUrl()}/designers?${buildDesignerListSearch(params).toString()}`,
  );

/**
 * 브라우저에서 호출한다. `/designers`는 FE 페이지와 경로가 겹쳐
 * `/api/designers` rewrite(next.config)로 BE에 보낸다.
 */
const fetchDesignerListFromClient = async (
  params: FetchDesignerListParams = {},
): Promise<DesignerListResult> =>
  requestDesignerList(`/api/designers?${buildDesignerListSearch(params).toString()}`);

const formatDesignerStudio = (designer: Designer): string => {
  const place = designer.workplaceName?.trim();
  const area = [designer.regionSido, designer.regionSigungu].filter(Boolean).join(' ');
  if (place && area) {
    return `${place} · ${area}`;
  }
  if (place) {
    return place;
  }
  if (area) {
    return area;
  }
  if (designer.address?.trim()) {
    return designer.address.trim();
  }
  return '근무지 미등록';
};

const formatMinPrice = (minPrice: number | null): string | null => {
  if (minPrice === null) {
    return null;
  }
  return `시술가 ${minPrice.toLocaleString('ko-KR')}원~`;
};

export { fetchDesignerList, fetchDesignerListFromClient, formatDesignerStudio, formatMinPrice };
export type { FetchDesignerListParams, DesignerListResult };
