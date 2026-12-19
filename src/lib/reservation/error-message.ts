import { isApiError } from '@/lib/api/client';

// BE `code` → 화면 문구 (`be/docs/API_SPEC.md` §3)
const RESERVATION_ERROR_MESSAGES: Record<string, string> = {
  RESERVATION_TIME_CONFLICT: '방금 다른 예약이 잡혔어요. 다른 시간을 선택해 주세요.',
  RESERVATION_TOO_LATE: '시작 30분 전까지만 예약할 수 있어요. 다른 시간을 선택해 주세요.',
  RESERVATION_OUT_OF_RANGE: '오늘부터 55일 뒤까지만 예약할 수 있어요.',
  OUTSIDE_BUSINESS_HOURS: '영업시간이 아니에요. 다른 시간을 선택해 주세요.',
  DESIGNER_NOT_AVAILABLE: '지금은 예약할 수 없는 디자이너예요.',
  DESIGNER_NOT_FOUND: '지금은 예약할 수 없는 디자이너예요.',
  SERVICE_NOT_FOUND: '선택한 시술을 찾을 수 없어요. 페이지를 새로고침해 주세요.',
  SERVICE_DESIGNER_MISMATCH: '선택한 시술을 찾을 수 없어요. 페이지를 새로고침해 주세요.',
  RESERVATION_NOT_FOUND: '예약을 찾을 수 없어요.',
  VALIDATION_FAILED: '요청을 처리할 수 없어요. 예약 상태를 확인해 주세요.',
  UNAUTHORIZED: '로그인이 필요해요.',
  FORBIDDEN: '권한이 없어요.',
  INTERNAL_ERROR: '잠시 후 다시 시도해 주세요.',
};

/** 시간을 다시 골라야 하는 실패 (가능 시간 목록을 새로 불러온다) */
const TIME_RETRY_CODES = new Set([
  'RESERVATION_TIME_CONFLICT',
  'RESERVATION_TOO_LATE',
  'OUTSIDE_BUSINESS_HOURS',
]);

const reservationErrorMessage = (error: unknown, fallback: string): string => {
  if (isApiError(error)) {
    return RESERVATION_ERROR_MESSAGES[error.code] ?? fallback;
  }
  return fallback;
};

const needsTimeRetry = (error: unknown): boolean =>
  isApiError(error) && TIME_RETRY_CODES.has(error.code);

export { reservationErrorMessage, needsTimeRetry };
