import type { Designer } from '@/lib/designer/schema';

const formatCancelPolicySummary = (designer: Designer): string => {
  switch (designer.cancelPolicy) {
    case 'ALWAYS':
      return '언제든 취소할 수 있고, 전액 환불돼요.';
    case 'BEFORE_DAYS': {
      const days = designer.cancelBeforeDays;
      if (days == null) {
        return '예약일 기준 기한 내에만 취소할 수 있고, 전액 환불돼요.';
      }
      return `예약일 ${days}일 전까지 취소할 수 있고, 전액 환불돼요.`;
    }
    case 'NO_REFUND':
      return '취소할 수 있지만 환불되지 않아요.';
    case 'MANUAL':
      return '취소는 요청만 가능하고, 환불은 디자이너가 확인 후 결정해요.';
  }
};

const formatCancelPolicyNote = (designer: Designer): string => {
  const notice = designer.cancelNotice?.trim();
  if (notice) {
    return notice;
  }
  if (designer.cancelPolicy === 'BEFORE_DAYS') {
    return '기한이 지나면 취소 버튼이 비활성화돼요. 문의가 필요하면 매장에 연락해 주세요.';
  }
  if (designer.cancelPolicy === 'MANUAL') {
    return '취소를 원하시면 요청해 주세요. 확인 후 환불 여부를 알려드릴게요.';
  }
  if (designer.cancelPolicy === 'NO_REFUND') {
    return '취소 시 환불이 없다는 안내가 함께 표시돼요.';
  }
  return '문의가 필요하면 매장에 연락해 주세요.';
};

export { formatCancelPolicySummary, formatCancelPolicyNote };
