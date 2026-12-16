import { notFound } from 'next/navigation';
import { isApiError } from '@/lib/api/client';
import { fetchDesignerById } from '@/lib/designer/api';
import type { Designer } from '@/lib/designer/schema';

/** 디자이너 상세 조회. 없거나(404/DESIGNER_NOT_FOUND) id가 잘못되면(VALIDATION_FAILED) notFound(). */
const fetchDesignerOrNotFound = async (id: string): Promise<Designer> => {
  try {
    return await fetchDesignerById(id);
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
};

export { fetchDesignerOrNotFound };
