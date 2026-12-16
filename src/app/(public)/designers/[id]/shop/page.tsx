import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { toShopInfoData } from '@/components/designer-detail/data';
import { ShopInfo } from '@/components/designer-detail/shop-info';
import { isApiError } from '@/lib/api/client';
import {
  fetchDesignerById,
  fetchDesignerScheduleExceptions,
  fetchDesignerWeeklySchedules,
} from '@/lib/designer/api';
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
      description: `${designer.nickname} 디자이너의 매장 정보를 확인해 보세요.`,
    };
  } catch {
    return { title: '매장 정보' };
  }
}

export default async function DesignerShopPage({ params }: DesignerShopPageProps) {
  const { id } = await params;

  let designer;
  try {
    designer = await fetchDesignerById(id);
  } catch (error) {
    if (
      isApiError(error) &&
      (error.status === 404 ||
        error.code === 'DESIGNER_NOT_FOUND' ||
        error.code === 'VALIDATION_FAILED')
    ) {
      notFound();
    }
    throw error;
  }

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
