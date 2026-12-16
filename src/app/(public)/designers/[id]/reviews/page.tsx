import type { Metadata } from 'next';
import {
  ReviewSection,
  type DesignerReviewItem,
  type ReviewDistributionItem,
} from '@/components/designer-detail/review-section';
import { isApiError } from '@/lib/api/client';
import { fetchDesignerById } from '@/lib/designer/api';

type DesignerReviewsPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: DesignerReviewsPageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const designer = await fetchDesignerById(id);
    return {
      title: `리뷰 · ${designer.nickname}`,
      description: `${designer.nickname} 디자이너의 리뷰를 확인해 보세요.`,
    };
  } catch (error) {
    if (isApiError(error) && (error.status === 404 || error.code === 'DESIGNER_NOT_FOUND')) {
      return { title: '리뷰' };
    }
    return { title: '리뷰' };
  }
}

const DISTRIBUTION: readonly ReviewDistributionItem[] = [
  { score: 5, count: 198, barClassName: 'w-full' },
  { score: 4, count: 35, barClassName: 'w-[18%]' },
  { score: 3, count: 7, barClassName: 'w-[3.5%]' },
  { score: 2, count: 2, barClassName: 'w-[1.5%]' },
  { score: 1, count: 1, barClassName: 'w-[1.5%]' },
];

const REVIEWS: readonly DesignerReviewItem[] = [
  {
    id: '1',
    nickname: '달콤이',
    rating: 5,
    service: '레이어드컷',
    date: '2026.12.03',
    content: '원하는 스타일을 정확히 이해해 주셔서 만족스러웠어요. 다음에도 꼭 다시 예약할게요!',
    photoCount: 2,
  },
  {
    id: '2',
    nickname: '하늘',
    rating: 5,
    service: '커트',
    date: '2026.11.28',
    content: '손질이 쉬운 길이로 잘라주셨어요. 상담이 꼼꼼해요.',
    photoCount: 0,
  },
  {
    id: '3',
    nickname: '민트초코',
    rating: 4,
    service: '펌',
    date: '2026.11.21',
    content: '결과물이 사진과 거의 같았어요. 대기 시간만 조금 길었어요.',
    photoCount: 1,
  },
  {
    id: '4',
    nickname: '지후',
    rating: 5,
    service: '염색',
    date: '2026.11.14',
    content: '색이 정말 예쁘게 나왔어요. 머릿결 관리 팁도 알려주셨어요.',
    photoCount: 3,
  },
];

export default function DesignerReviewsPage() {
  return (
    <ReviewSection
      totalCount={243}
      averageRating="4.9"
      distribution={DISTRIBUTION}
      reviews={REVIEWS}
    />
  );
}
