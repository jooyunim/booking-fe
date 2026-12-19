import { z } from 'zod';
import { ApiError, parseApiEnvelope, parseApiResponse } from '@/lib/api/envelope';

let refreshInFlight: Promise<boolean> | null = null;

const refreshSession = async (): Promise<boolean> => {
  if (!refreshInFlight) {
    refreshInFlight = (async () => {
      try {
        const response = await fetch('/auth/refresh', {
          method: 'POST',
          credentials: 'include',
        });
        return response.ok;
      } catch {
        return false;
      } finally {
        refreshInFlight = null;
      }
    })();
  }

  return refreshInFlight;
};

const shouldAttemptRefresh = (path: string, status: number): boolean => {
  if (status !== 401) {
    return false;
  }
  return path !== '/auth/login' && path !== '/auth/signup' && path !== '/auth/refresh';
};

type ApiRequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

const fetchWithRefresh = async (path: string, options: ApiRequestOptions): Promise<Response> => {
  const headers = new Headers(options.headers);
  if (options.body !== undefined && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const execute = async (): Promise<Response> =>
    fetch(path, {
      ...options,
      headers,
      credentials: 'include',
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });

  const response = await execute();

  if (shouldAttemptRefresh(path, response.status)) {
    const refreshed = await refreshSession();
    if (refreshed) {
      return execute();
    }
  }

  return response;
};

const apiRequest = async <T>(
  path: string,
  dataSchema: z.ZodType<T>,
  options: ApiRequestOptions = {},
): Promise<T> => parseApiResponse(await fetchWithRefresh(path, options), dataSchema);

/** 성공 응답의 `data` 외 최상위 필드(`nextCursor` 등)까지 필요할 때 쓴다. */
const apiRequestEnvelope = async <T>(
  path: string,
  envelopeSchema: z.ZodType<T>,
  options: ApiRequestOptions = {},
): Promise<T> => parseApiEnvelope(await fetchWithRefresh(path, options), envelopeSchema);

const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

export { apiRequest, apiRequestEnvelope, isApiError, refreshSession };
