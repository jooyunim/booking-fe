import { apiRequest } from '@/lib/api/client';
import {
  availableTimesSchema,
  reservationListSchema,
  reservationSchema,
  type AvailableTimes,
  type CreateReservationBody,
  type Reservation,
} from '@/lib/reservation/schema';

// 브라우저에서 쿠키를 실어 BE를 호출한다. `/reservations/*`·`/designers/*`는 FE 페이지와 겹쳐
// `next.config.ts`의 `/api/reservations`·`/api/designers` rewrite를 쓴다.

const reservationPath = (id: string): string => `/api/reservations/${encodeURIComponent(id)}`;

const fetchAvailableTimes = (
  designerId: string,
  params: { date: string; serviceId: string },
): Promise<AvailableTimes> => {
  const search = new URLSearchParams({ date: params.date, serviceId: params.serviceId });
  return apiRequest(
    `/api/designers/${encodeURIComponent(designerId)}/available-times?${search.toString()}`,
    availableTimesSchema,
  );
};

const createReservation = (body: CreateReservationBody): Promise<Reservation> =>
  apiRequest('/api/reservations', reservationSchema, { method: 'POST', body });

const fetchReservation = (id: string): Promise<Reservation> =>
  apiRequest(reservationPath(id), reservationSchema);

const fetchMyReservations = (): Promise<Reservation[]> =>
  apiRequest('/api/reservations/me', reservationListSchema);

const cancelReservation = (id: string): Promise<Reservation> =>
  apiRequest(`${reservationPath(id)}/cancel`, reservationSchema, { method: 'POST' });

const fetchDesignerReservations = (designerId: string): Promise<Reservation[]> =>
  apiRequest(
    `/api/designers/${encodeURIComponent(designerId)}/reservations`,
    reservationListSchema,
  );

const designerCancelReservation = (id: string): Promise<Reservation> =>
  apiRequest(`${reservationPath(id)}/designer-cancel`, reservationSchema, {
    method: 'POST',
    body: {},
  });

/** 디자이너가 시술 후 남기는 결과 (`PATCH /reservations/:id/status`) */
type ReservationOutcome = 'COMPLETED' | 'NO_SHOW';

const updateReservationStatus = (id: string, status: ReservationOutcome): Promise<Reservation> =>
  apiRequest(`${reservationPath(id)}/status`, reservationSchema, {
    method: 'PATCH',
    body: { status },
  });

export {
  fetchAvailableTimes,
  createReservation,
  fetchReservation,
  fetchMyReservations,
  cancelReservation,
  fetchDesignerReservations,
  designerCancelReservation,
  updateReservationStatus,
};
export type { ReservationOutcome };
