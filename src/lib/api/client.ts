import { z } from 'zod';
import { ApiError, parseApiResponse } from '@/lib/api/envelope';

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

const apiRequest = async <T>(
  path: string,
  dataSchema: z.ZodType<T>,
  options: ApiRequestOptions = {},
): Promise<T> => {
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

  let response = await execute();

  if (shouldAttemptRefresh(path, response.status)) {
    const refreshed = await refreshSession();
    if (refreshed) {
      response = await execute();
    }
  }

  return parseApiResponse(response, dataSchema);
};

const isApiError = (error: unknown): error is ApiError => error instanceof ApiError;

export { apiRequest, isApiError, refreshSession };
