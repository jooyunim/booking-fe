import { cache } from 'react';
import { ApiError } from '@/lib/api/envelope';
import {
  designerDetailResponseSchema,
  designerListResponseSchema,
  designerServiceListResponseSchema,
  scheduleExceptionListResponseSchema,
  weeklyScheduleListResponseSchema,
  type Designer,
  type DesignerService,
  type ScheduleException,
  type WeeklySchedule,
} from '@/lib/designer/schema';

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

const readErrorPayload = (
  json: unknown,
  fallbackMessage: string,
): { code: string; message: string } => {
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
      : fallbackMessage;
  return { code, message };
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
    const { code, message } = readErrorPayload(json, '디자이너 목록을 불러오지 못했습니다.');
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

const fetchDesignerByIdUncached = async (id: string): Promise<Designer> => {
  let response: Response;
  try {
    response = await fetch(`${backendBaseUrl()}/designers/${encodeURIComponent(id)}`, {
      method: 'GET',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('INTERNAL_ERROR', '디자이너 정보를 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const { code, message } = readErrorPayload(json, '디자이너 정보를 불러오지 못했습니다.');
    throw new ApiError(code, message, response.status);
  }

  const parsed = designerDetailResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return parsed.data.data;
};

const fetchDesignerById = cache(fetchDesignerByIdUncached);

const fetchDesignerServices = async (designerId: string): Promise<DesignerService[]> => {
  let response: Response;
  try {
    response = await fetch(
      `${backendBaseUrl()}/designers/${encodeURIComponent(designerId)}/services`,
      {
        method: 'GET',
        cache: 'no-store',
      },
    );
  } catch {
    throw new ApiError('INTERNAL_ERROR', '시술 목록을 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const { code, message } = readErrorPayload(json, '시술 목록을 불러오지 못했습니다.');
    throw new ApiError(code, message, response.status);
  }

  const parsed = designerServiceListResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return parsed.data.data;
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

const fetchDesignerWeeklySchedules = async (designerId: string): Promise<WeeklySchedule[]> => {
  let response: Response;
  try {
    response = await fetch(
      `${backendBaseUrl()}/designers/${encodeURIComponent(designerId)}/weekly-schedules`,
      {
        method: 'GET',
        cache: 'no-store',
      },
    );
  } catch {
    throw new ApiError('INTERNAL_ERROR', '영업시간을 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const { code, message } = readErrorPayload(json, '영업시간을 불러오지 못했습니다.');
    throw new ApiError(code, message, response.status);
  }

  const parsed = weeklyScheduleListResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return parsed.data.data;
};

type FetchScheduleExceptionsParams = {
  from?: string;
  to?: string;
};

const fetchDesignerScheduleExceptions = async (
  designerId: string,
  params: FetchScheduleExceptionsParams = {},
): Promise<ScheduleException[]> => {
  const url = new URL(
    `${backendBaseUrl()}/designers/${encodeURIComponent(designerId)}/schedule-exceptions`,
  );
  if (params.from) {
    url.searchParams.set('from', params.from);
  }
  if (params.to) {
    url.searchParams.set('to', params.to);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
    });
  } catch {
    throw new ApiError('INTERNAL_ERROR', '휴무·예외일을 불러오지 못했습니다.', 500);
  }

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    throw new ApiError('INTERNAL_ERROR', '응답을 해석하지 못했습니다.', response.status);
  }

  if (!response.ok) {
    const { code, message } = readErrorPayload(json, '휴무·예외일을 불러오지 못했습니다.');
    throw new ApiError(code, message, response.status);
  }

  const parsed = scheduleExceptionListResponseSchema.safeParse(json);
  if (!parsed.success) {
    throw new ApiError('INTERNAL_ERROR', '응답 형식이 올바르지 않습니다.', response.status);
  }

  return parsed.data.data;
};

const formatServiceDuration = (durationMinutes: number): string => `소요 ${durationMinutes}분`;

const formatServicePrice = (price: number): string => `${price.toLocaleString('ko-KR')}원`;

const WEEKDAY_LABELS = ['일', '월', '화', '수', '목', '금', '토'] as const;

const formatWeekdayLabel = (weekday: number): string => WEEKDAY_LABELS[weekday] ?? String(weekday);

const formatExceptionDateLabel = (ymd: string): string => {
  const [year, month, day] = ymd.split('-').map(Number);
  if (!year || !month || !day) {
    return ymd;
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = WEEKDAY_LABELS[date.getUTCDay()] ?? '';
  return `${month}월 ${day}일 (${weekday})`;
};

const formatExceptionNote = (exception: ScheduleException): string => {
  if (exception.type === 'CLOSED') {
    return exception.memo?.trim() || '휴무';
  }
  const range =
    exception.startTime && exception.endTime
      ? `${exception.startTime} – ${exception.endTime}`
      : '단축 영업';
  const memo = exception.memo?.trim();
  return memo ? `${memo} ${range}` : `단축 영업 ${range}`;
};

export {
  fetchDesignerList,
  fetchDesignerListFromClient,
  fetchDesignerById,
  fetchDesignerServices,
  fetchDesignerWeeklySchedules,
  fetchDesignerScheduleExceptions,
  formatDesignerStudio,
  formatMinPrice,
  formatServiceDuration,
  formatServicePrice,
  formatWeekdayLabel,
  formatExceptionDateLabel,
  formatExceptionNote,
};
export type { FetchDesignerListParams, DesignerListResult, FetchScheduleExceptionsParams };
