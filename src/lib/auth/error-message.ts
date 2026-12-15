const AUTH_ERROR_MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: '이메일 또는 비밀번호가 올바르지 않아요.',
  ACCOUNT_DELETED: '탈퇴한 계정입니다.',
  ACCOUNT_SUSPENDED: '정지된 계정입니다.',
  EMAIL_ALREADY_EXISTS: '이미 사용 중인 이메일입니다.',
  PHONE_ALREADY_EXISTS: '이미 사용 중인 휴대전화입니다.',
  VALIDATION_FAILED: '입력값을 확인해 주세요.',
  UNAUTHORIZED: '로그인이 필요합니다.',
  FORBIDDEN: '권한이 없습니다.',
  INTERNAL_ERROR: '잠시 후 다시 시도해 주세요.',
};

const authErrorMessage = (code: string, fallback?: string): string =>
  AUTH_ERROR_MESSAGES[code] ?? fallback ?? '요청을 처리하지 못했습니다.';

export { authErrorMessage };
