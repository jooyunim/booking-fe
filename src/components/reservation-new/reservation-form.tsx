'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { BottomCta } from '@/components/reservation-new/bottom-cta';
import { DateSection, type CalendarDay } from '@/components/reservation-new/date-section';
import { NoteSection } from '@/components/reservation-new/note-section';
import { ServiceSection, type ServiceOption } from '@/components/reservation-new/service-section';
import { SummaryPanel } from '@/components/reservation-new/summary-panel';
import { TimeSection, type TimeSlot } from '@/components/reservation-new/time-section';
import type { DesignerService } from '@/lib/designer/schema';
import type { DayHours } from '@/lib/reservation/booking-calendar';
import { needsTimeRetry, reservationErrorMessage } from '@/lib/reservation/error-message';
import { formatPrice, formatServiceSummary, formatYmdLabel } from '@/lib/reservation/format';
import { buildMonthWeeks, kstTimeOf, parseYmd } from '@/lib/reservation/kst';
import { useAvailableTimes, useCreateReservation } from '@/lib/reservation/queries';
import {
  reservationFormSchema,
  type ReservationFormValues,
} from '@/lib/reservation/reservation-form.schema';
import { REQUEST_MESSAGE_MAX_LENGTH } from '@/lib/reservation/schema';

type ReservationFormProps = {
  designer: { id: string; name: string; studio: string };
  services: readonly DesignerService[];
  todayYmd: string;
  viewMonth: { year: number; month: number };
  /** 예약 가능 범위 안 날짜별 영업시간 (휴무 null). 키가 없으면 범위 밖 */
  bookableDays: Readonly<Record<string, DayHours>>;
  closedHint?: string;
  prevMonthHref: string | null;
  nextMonthHref: string | null;
};

const EMPTY_VALUES: ReservationFormValues = {
  serviceId: '',
  date: '',
  startAt: '',
  requestMessage: '',
};

export function ReservationForm({
  designer,
  services,
  todayYmd,
  viewMonth,
  bookableDays,
  closedHint,
  prevMonthHref,
  nextMonthHref,
}: ReservationFormProps) {
  const router = useRouter();
  const createReservation = useCreateReservation();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    setError,
    clearErrors,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationFormSchema),
    defaultValues: EMPTY_VALUES,
  });

  const [serviceId, date, startAt, requestMessage] = useWatch({
    control,
    name: ['serviceId', 'date', 'startAt', 'requestMessage'],
  });

  const availableTimes = useAvailableTimes(designer.id, serviceId, date);
  const selectedService = services.find((service) => service.id === serviceId);

  // 제출 후에는 선택할 때마다 다시 검증해 오류 문구를 지운다.
  const selectOptions = { shouldValidate: isSubmitted };

  const selectService = (id: string) => {
    clearErrors('root');
    setValue('serviceId', id, selectOptions);
    setValue('startAt', '');
  };

  const selectDate = (ymd: string) => {
    clearErrors('root');
    setValue('date', ymd, selectOptions);
    setValue('startAt', '');
  };

  const selectTime = (value: string) => {
    clearErrors('root');
    setValue('startAt', value, selectOptions);
  };

  const onSubmit = handleSubmit(async (values) => {
    clearErrors('root');
    const message = values.requestMessage.trim();
    try {
      const reservation = await createReservation.mutateAsync({
        designerId: Number(designer.id),
        serviceId: Number(values.serviceId),
        startAt: values.startAt,
        requestMessage: message === '' ? undefined : message,
      });
      router.push(`/reservations/${encodeURIComponent(reservation.id)}/confirmed`);
    } catch (error) {
      setError('root', {
        message: reservationErrorMessage(error, '예약하지 못했어요. 잠시 후 다시 시도해 주세요.'),
      });
      if (needsTimeRetry(error)) {
        setValue('startAt', '');
        void availableTimes.refetch();
      }
    }
  });

  const serviceOptions: ServiceOption[] = services.map((service) => ({
    id: service.id,
    name: service.name,
    durationLabel: `소요시간 ${String(service.durationMinutes)}분`,
    priceLabel: formatPrice(service.price),
  }));

  const weeks: CalendarDay[][] = buildMonthWeeks(viewMonth.year, viewMonth.month).map((week) =>
    week.map((ymd) => {
      if (ymd === null) {
        return { ymd: null, day: null };
      }
      const bookable = bookableDays[ymd] != null;
      const state: CalendarDay['state'] =
        ymd === date ? 'selected' : !bookable ? 'muted' : ymd === todayYmd ? 'today' : 'available';
      return { ymd, day: parseYmd(ymd).day, state };
    }),
  );

  const times = availableTimes.data?.times ?? [];
  const slots: TimeSlot[] = times.map((item) => ({
    time: item.time,
    startAt: item.startAt,
    state: !item.available ? 'unavailable' : item.startAt === startAt ? 'selected' : 'available',
  }));

  const timeMessage = (() => {
    if (!serviceId) return '시술을 먼저 선택해 주세요.';
    if (!date) return '날짜를 선택해 주세요.';
    if (availableTimes.isPending) return '예약 가능한 시간을 불러오는 중이에요.';
    if (availableTimes.isError) {
      return reservationErrorMessage(availableTimes.error, '예약 가능한 시간을 불러오지 못했어요.');
    }
    if (times.length === 0) return '이 날은 예약할 수 있는 시간이 없어요.';
    return null;
  })();

  const dayHours = date ? bookableDays[date] : null;
  const lastTime = times.at(-1)?.time;
  const hoursNote = dayHours
    ? `영업시간 ${dayHours.startTime} – ${dayHours.endTime}${
        lastTime ? `  ·  마지막 예약 ${lastTime}` : ''
      }`
    : null;

  const dateTimeLabel = date
    ? `${formatYmdLabel(date)}${startAt ? ` ${kstTimeOf(startAt)}` : ''}`
    : '선택해 주세요';
  const priceLabel = selectedService ? formatPrice(selectedService.price) : '-';

  const submitError =
    errors.serviceId?.message ??
    errors.date?.message ??
    errors.startAt?.message ??
    errors.root?.message;
  const submitting = isSubmitting || createReservation.isSuccess;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex w-full max-w-[1200px] flex-col items-start gap-4 md:flex-row md:gap-7"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <ServiceSection services={serviceOptions} selectedId={serviceId} onSelect={selectService} />
        <DateSection
          monthLabel={`${String(viewMonth.year)}년 ${String(viewMonth.month)}월`}
          weeks={weeks}
          hint={closedHint}
          prevMonthHref={prevMonthHref}
          nextMonthHref={nextMonthHref}
          onSelect={selectDate}
        />
        <TimeSection
          hoursNote={hoursNote}
          slots={slots}
          message={timeMessage}
          onSelect={selectTime}
        />
        <NoteSection
          placeholder="디자이너에게 전달할 내용을 적어 주세요. (선택)"
          countLabel={`${String(requestMessage.length)} / ${String(REQUEST_MESSAGE_MAX_LENGTH)}`}
          maxLength={REQUEST_MESSAGE_MAX_LENGTH}
          registration={register('requestMessage')}
          error={errors.requestMessage?.message}
        />
      </div>
      <SummaryPanel
        designerName={designer.name}
        studio={designer.studio}
        rows={[
          {
            label: '시술',
            value: selectedService ? formatServiceSummary(selectedService) : '선택해 주세요',
          },
          { label: '일시', value: dateTimeLabel },
          { label: '결제 금액', value: priceLabel, emphasize: true },
        ]}
        notice="예약 확인 후 취소 정책에 따라 취소할 수 있어요."
        submitting={submitting}
        error={submitError}
      />

      <BottomCta priceLabel={priceLabel} submitting={submitting} error={submitError} />
    </form>
  );
}
