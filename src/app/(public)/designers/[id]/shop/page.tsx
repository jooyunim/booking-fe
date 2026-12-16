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

  let schedules: WeeklySchedule[] = [];
  let exceptions: ScheduleException[] = [];

  try {
    [schedules, exceptions] = await Promise.all([
      fetchDesignerWeeklySchedules(id),
      fetchDesignerScheduleExceptions(id),
    ]);
  } catch {
    schedules = [];
    exceptions = [];
  }

  return (
    <ShopInfo
      data={toShopInfoData({
        designer,
        schedules,
        exceptions,
      })}
    />
  );
}
