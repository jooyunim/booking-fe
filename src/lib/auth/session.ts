import { cookies } from 'next/headers';
import { publicUserSchema, type PublicUser } from '@/lib/auth/types';

const backendBaseUrl = (): string => process.env.BACKEND_URL ?? 'http://localhost:4000';

const getSession = async (): Promise<PublicUser | null> => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('access_token')?.value;
  if (!accessToken) {
    return null;
  }

  try {
    const response = await fetch(`${backendBaseUrl()}/auth/me`, {
      method: 'GET',
      headers: {
        Cookie: `access_token=${accessToken}`,
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const json: unknown = await response.json();
    if (typeof json !== 'object' || json === null || !('data' in json)) {
      return null;
    }

    const parsed = publicUserSchema.safeParse((json as { data: unknown }).data);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
};

export { getSession };
