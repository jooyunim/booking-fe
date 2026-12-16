const DEFAULT_NEXT_PATH = '/designers';

// 같은 origin의 경로만 허용한다. 브라우저는 `\`를 `/`로 바꿔 읽으므로(`/\evil.com` → `//evil.com`)
// 백슬래시·제어문자를 거부하고, 파싱한 origin이 그대로인지 다시 확인한다.
const UNSAFE_CHARS = /[\\\u0000-\u001f\u007f]/;
const BASE_ORIGIN = 'http://localhost';

const safeNextPath = (value: string | null | undefined): string => {
  if (!value || !value.startsWith('/') || value.startsWith('//') || UNSAFE_CHARS.test(value)) {
    return DEFAULT_NEXT_PATH;
  }

  try {
    const url = new URL(value, BASE_ORIGIN);
    if (url.origin !== BASE_ORIGIN) {
      return DEFAULT_NEXT_PATH;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return DEFAULT_NEXT_PATH;
  }
};

export { DEFAULT_NEXT_PATH, safeNextPath };
