const DEFAULT_NEXT_PATH = '/designers';

const safeNextPath = (value: string | null | undefined): string => {
  if (!value || !value.startsWith('/') || value.startsWith('//')) {
    return DEFAULT_NEXT_PATH;
  }
  return value;
};

export { DEFAULT_NEXT_PATH, safeNextPath };
