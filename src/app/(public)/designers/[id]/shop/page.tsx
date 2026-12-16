import type { Metadata } from 'next';
import { toShopInfoData } from '@/components/designer-detail/data';
import { ShopInfo } from '@/components/designer-detail/shop-info';
import {
  fetchDesignerById,
  fetchDesignerScheduleExceptions,
  fetchDesignerWeeklySchedules,
} from '@/lib/designer/api';
import { fetchDesignerOrNotFound } from '@/lib/designer/fetch-designer-or-not-found';
import type { ScheduleException, WeeklySchedule } from '@/lib/designer/schema';

type DesignerShopPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: DesignerShopPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const designer = await fetchDesignerById(id);
    return {
      title: `매장 정보 · ${designer.nickname}`,
      description: `${designer.nickname} 디자이너의 매장 정보와 취소 정책을 확인해 보세요.`,
    };
  } catch {
    return { title: '매장 정보' };
  }
}

export default async function DesignerShopPage({ params }: DesignerShopPageProps) {
  const { id } = await params;

  const designer = await fetchDesignerOrNotFound(id);

  // 한쪽이 실패해도 다른 쪽 결과는 보여주고, 실패 사실은 안내한다.
  const [schedulesResult, exceptionsResult] = await Promise.allSettled([
    fetchDesignerWeeklySchedules(id),
    fetchDesignerScheduleExceptions(id),
  ]);
  const schedules: WeeklySchedule[] =
    schedulesResult.status === 'fulfilled' ? schedulesResult.value : [];
  const exceptions: ScheduleException[] =
    exceptionsResult.status === 'fulfilled' ? exceptionsResult.value : [];
  const hoursError =
    schedulesResult.status === 'rejected' || exceptionsResult.status === 'rejected'
      ? '영업시간 정보를 불러오지 못했어요. 잠시 후 다시 확인해 주세요.'
      : null;

  return (
    <ShopInfo
      data={toShopInfoData({
        designer,
        schedules,
        exceptions,
        hoursError,
      })}
    />
  );
}
