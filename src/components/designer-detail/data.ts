import type { DesignerProfileData } from '@/components/designer-detail/profile-card';
import type {
  ShopExceptionRow,
  ShopHoursRow,
  ShopInfoData,
} from '@/components/designer-detail/shop-info';
import {
  formatDesignerStudio,
  formatExceptionDateLabel,
  formatExceptionNote,
  formatWeekdayLabel,
} from '@/lib/designer/api';
import {
  formatCancelPolicyNote,
  formatCancelPolicySummary,
} from '@/lib/designer/cancel-policy-copy';
import type { Designer, ScheduleException, WeeklySchedule } from '@/lib/designer/schema';

const toDesignerProfileData = (designer: Designer): DesignerProfileData => ({
  name: designer.nickname,
  studio: formatDesignerStudio(designer),
  tags: [],
  ratingShort: null,
  ratingSummary: null,
});

const toShopHoursRows = (schedules: readonly WeeklySchedule[]): ShopHoursRow[] => {
  if (schedules.length === 0) {
    return [];
  }

  const byWeekday = new Map(schedules.map((row) => [row.weekday, row]));
  const rows: ShopHoursRow[] = [];

  for (let weekday = 0; weekday <= 6; weekday += 1) {
    const schedule = byWeekday.get(weekday);
    if (schedule) {
      rows.push({
        label: formatWeekdayLabel(weekday),
        value: `${schedule.startTime} – ${schedule.endTime}`,
      });
    } else {
      rows.push({
        label: formatWeekdayLabel(weekday),
        value: '휴무',
        muted: true,
        danger: true,
      });
    }
  }

  return rows;
};

const toShopExceptionRows = (exceptions: readonly ScheduleException[]): ShopExceptionRow[] =>
  exceptions.map((exception) => ({
    date: formatExceptionDateLabel(exception.date),
    note: formatExceptionNote(exception),
  }));

type ToShopInfoDataInput = {
  designer: Designer;
  schedules: readonly WeeklySchedule[];
  exceptions: readonly ScheduleException[];
  hoursError?: string | null;
};

const toShopInfoData = ({
  designer,
  schedules,
  exceptions,
  hoursError = null,
}: ToShopInfoDataInput): ShopInfoData => {
  const region = [designer.regionSido, designer.regionSigungu].filter(Boolean).join(' ');
  const address = designer.address?.trim() || region || '주소 미등록';

  return {
    intro: designer.description?.trim() || '소개가 아직 등록되지 않았어요.',
    storeName: designer.workplaceName?.trim() || '근무지 미등록',
    address,
    hours: toShopHoursRows(schedules),
    hoursNotice: schedules.length > 0 ? '마지막 예약은 영업 종료 30분 전까지 가능해요.' : null,
    exceptions: toShopExceptionRows(exceptions),
    hoursError,
    cancelPolicy: formatCancelPolicySummary(designer),
    cancelNote: formatCancelPolicyNote(designer),
  };
};

export { toDesignerProfileData, toShopInfoData };
