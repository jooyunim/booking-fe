export type StudioReviewItem = {
  id: string;
  nickname: string;
  rating: number;
  serviceDate: string;
  content: string;
  relativeTime: string;
};

export const REVIEW_SUMMARY = {
  averageRating: '4.8',
  totalCountLabel: '128개',
  monthCountLabel: '12개',
} as const;

export const STUDIO_REVIEWS = [
  {
    id: 'review-1',
    nickname: '달콤이',
    rating: 5,
    serviceDate: '레이어드컷 · 12월 3일 (목)',
    content: '원하는 스타일을 정확히 이해해 주셔서 만족스러웠어요. 다음에도 꼭 다시 예약할게요!',
    relativeTime: '2일 전',
  },
  {
    id: 'review-2',
    nickname: '하늘',
    rating: 4,
    serviceDate: '펌 · 11월 28일 (토)',
    content: '상담이 꼼꼼했고 결과물이 사진과 거의 같았어요.',
    relativeTime: '1주 전',
  },
  {
    id: 'review-3',
    nickname: '민트초코',
    rating: 5,
    serviceDate: '염색 · 11월 21일 (토)',
    content: '색이 정말 예쁘게 나왔어요. 머릿결 관리 팁도 알려주셨어요.',
    relativeTime: '2주 전',
  },
  {
    id: 'review-4',
    nickname: '지후',
    rating: 4,
    serviceDate: '커트 · 11월 14일 (토)',
    content: '깔끔하게 잘 잘라주셨어요.',
    relativeTime: '3주 전',
  },
] as const satisfies ReadonlyArray<StudioReviewItem>;
