'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchMe } from '@/lib/auth/api';
import type { PublicUser } from '@/lib/auth/types';

const meQueryKey = ['auth', 'me'] as const;

type UseMeOptions = {
  initialData?: PublicUser | null;
  enabled?: boolean;
};

const useMe = (options: UseMeOptions = {}) => {
  const hasInitialUser = options.initialData != null;

  return useQuery({
    queryKey: meQueryKey,
    queryFn: fetchMe,
    initialData: options.initialData ?? undefined,
    enabled: options.enabled ?? true,
    staleTime: hasInitialUser ? 60_000 : 0,
  });
};

export { meQueryKey, useMe };
