'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  cancelReservation,
  createReservation,
  designerCancelReservation,
  fetchAvailableTimes,
  fetchDesignerReservations,
  fetchMyReservations,
  fetchReservation,
  updateReservationStatus,
  type ReservationOutcome,
} from '@/lib/reservation/client-api';
import type { CreateReservationBody } from '@/lib/reservation/schema';

const reservationKeys = {
  all: ['reservations'] as const,
  mine: () => [...reservationKeys.all, 'me'] as const,
  detail: (id: string) => [...reservationKeys.all, 'detail', id] as const,
  designer: (designerId: string) => [...reservationKeys.all, 'designer', designerId] as const,
  availableTimes: (designerId: string, serviceId: string, date: string) =>
    [...reservationKeys.all, 'available-times', designerId, serviceId, date] as const,
};

/** 예약 가능 시간은 조회 시점 상태라 캐시하지 않는다 (실제 점유는 생성에서 다시 검증). */
const useAvailableTimes = (designerId: string, serviceId: string, date: string) =>
  useQuery({
    queryKey: reservationKeys.availableTimes(designerId, serviceId, date),
    queryFn: () => fetchAvailableTimes(designerId, { serviceId, date }),
    enabled: serviceId !== '' && date !== '',
    staleTime: 0,
  });

const useCreateReservation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateReservationBody) => createReservation(body),
    onSuccess: (reservation) => {
      queryClient.setQueryData(reservationKeys.detail(reservation.id), reservation);
      return queryClient.invalidateQueries({ queryKey: reservationKeys.mine() });
    },
  });
};

const useReservation = (id: string) =>
  useQuery({
    queryKey: reservationKeys.detail(id),
    queryFn: () => fetchReservation(id),
  });

const useMyReservations = () =>
  useQuery({
    queryKey: reservationKeys.mine(),
    queryFn: fetchMyReservations,
  });

const useCancelReservation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => cancelReservation(id),
    onSettled: () => queryClient.invalidateQueries({ queryKey: reservationKeys.all }),
  });
};

const useDesignerReservations = (designerId: string) =>
  useQuery({
    queryKey: reservationKeys.designer(designerId),
    queryFn: () => fetchDesignerReservations(designerId),
  });

const useDesignerCancelReservation = (designerId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => designerCancelReservation(id),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: reservationKeys.designer(designerId) }),
  });
};

const useUpdateReservationStatus = (designerId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: ReservationOutcome }) =>
      updateReservationStatus(id, status),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: reservationKeys.designer(designerId) }),
  });
};

export {
  reservationKeys,
  useAvailableTimes,
  useCreateReservation,
  useReservation,
  useMyReservations,
  useCancelReservation,
  useDesignerReservations,
  useDesignerCancelReservation,
  useUpdateReservationStatus,
};
