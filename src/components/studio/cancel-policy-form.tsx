'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Icon } from '@/components/icon';
import { isApiError } from '@/lib/api/client';
import { parseApiResponse } from '@/lib/api/envelope';
import {
  cancelPolicyFormSchema,
  type CancelPolicyFormValues,
} from '@/lib/designer/cancel-policy-form.schema';
import { designerSchema, type CancelPolicy } from '@/lib/designer/schema';

type CancelPolicyOption = {
  id: CancelPolicy;
  title: string;
  description: string;
};

const CANCEL_POLICIES: readonly CancelPolicyOption[] = [
  {
    id: 'ALWAYS',
    title: '언제든 취소할 수 있어요',
    description: '고객이 언제든 취소하면 전액 환불돼요.',
  },
  {
    id: 'BEFORE_DAYS',
    title: '기한 내에만 취소할 수 있어요',
    description: '예약일 N일 전까지만 취소할 수 있고, 전액 환불돼요.',
  },
  {
    id: 'NO_REFUND',
    title: '취소는 가능하지만 환불하지 않아요',
    description: '취소 시 환불이 없다는 안내가 함께 표시돼요.',
  },
  {
    id: 'MANUAL',
    title: '디자이너가 확인 후 처리해요',
    description: '고객은 취소를 요청하고, 디자이너가 승인·거절해요.',
  },
];

const DAY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const;

type CancelPolicyFormProps = {
  designerId: string;
  initialValues: CancelPolicyFormValues;
};

export function CancelPolicyForm({ designerId, initialValues }: CancelPolicyFormProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    setError,
    clearErrors,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<CancelPolicyFormValues>({
    resolver: zodResolver(cancelPolicyFormSchema),
    defaultValues: initialValues,
  });

  const selectedPolicy = watch('cancelPolicy');
  const cancelNotice = watch('cancelNotice');
  const selectedDays = watch('cancelBeforeDays');

  const dayOptions: number[] = [...DAY_OPTIONS];
  if (selectedDays != null && !dayOptions.includes(selectedDays)) {
    dayOptions.push(selectedDays);
    dayOptions.sort((a, b) => a - b);
  }

  const onSubmit = handleSubmit(async (values) => {
    clearErrors('root');

    let response: Response;
    try {
      response = await fetch(`/api/designers/${encodeURIComponent(designerId)}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cancelPolicy: values.cancelPolicy,
          cancelBeforeDays: values.cancelPolicy === 'BEFORE_DAYS' ? values.cancelBeforeDays : null,
          cancelNotice: values.cancelNotice.trim() === '' ? null : values.cancelNotice.trim(),
        }),
      });
    } catch {
      setError('root', { message: '취소 정책을 저장하지 못했습니다.' });
      return;
    }

    try {
      await parseApiResponse(response, designerSchema);
      router.refresh();
    } catch (error) {
      if (isApiError(error)) {
        setError('root', { message: error.message });
        return;
      }
      setError('root', { message: '취소 정책을 저장하지 못했습니다.' });
    }
  });

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-4">
      <section
        aria-labelledby="studio-schedule-cancel-heading"
        className="flex w-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex w-full flex-col gap-[3px] overflow-hidden">
          <h2
            id="studio-schedule-cancel-heading"
            className="text-lg font-bold leading-normal text-foreground"
          >
            취소 정책
          </h2>
          <p className="text-[13px] font-normal leading-normal text-muted">
            고객이 예약을 취소할 때 적용돼요.
          </p>
        </div>

        <ul role="radiogroup" aria-label="취소 정책" className="flex w-full flex-col gap-4">
          {CANCEL_POLICIES.map((policy) => {
            const selected = policy.id === selectedPolicy;

            return (
              <li key={policy.id} className="w-full">
                <div
                  className={`flex w-full flex-col overflow-hidden rounded-xl border p-4 ${
                    selected
                      ? 'gap-3 border-accent bg-role-selected'
                      : 'border-border-soft bg-surface'
                  }`}
                >
                  <label className="flex w-full cursor-pointer items-start gap-3 overflow-hidden">
                    <input
                      type="radio"
                      value={policy.id}
                      className="sr-only"
                      {...register('cancelPolicy')}
                    />
                    <span
                      aria-hidden
                      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border ${
                        selected ? 'border-accent bg-accent' : 'border-border-soft bg-surface'
                      }`}
                    >
                      {selected ? (
                        <Icon src="/icons/check-white.svg" width={12} height={12} />
                      ) : null}
                    </span>

                    <span className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden">
                      <span className="flex flex-wrap items-center gap-2 overflow-hidden">
                        <span className="text-[15px] font-bold leading-normal text-foreground">
                          {policy.title}
                        </span>
                        <span
                          className={`overflow-hidden rounded-md px-2 py-0.5 text-[10px] font-medium leading-normal text-muted ${
                            selected ? 'bg-surface' : 'bg-chip'
                          }`}
                        >
                          {policy.id}
                        </span>
                      </span>
                      <span className="text-[13px] font-normal leading-normal text-muted">
                        {policy.description}
                      </span>
                    </span>
                  </label>

                  {selected && policy.id === 'BEFORE_DAYS' ? (
                    <div className="flex w-full flex-col gap-2 overflow-hidden">
                      <label
                        htmlFor="cancel-before-days"
                        className="text-sm font-medium leading-normal text-foreground"
                      >
                        취소 가능 기한
                      </label>
                      <select
                        id="cancel-before-days"
                        className="flex h-12 w-full items-center overflow-hidden rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm font-normal leading-normal text-foreground"
                        value={selectedDays ?? ''}
                        onChange={(event) => {
                          const next = Number(event.target.value);
                          setValue('cancelBeforeDays', Number.isFinite(next) ? next : null, {
                            shouldValidate: true,
                          });
                        }}
                      >
                        <option value="">기한을 선택하세요</option>
                        {dayOptions.map((days) => (
                          <option key={days} value={days}>
                            예약 {days}일 전까지
                          </option>
                        ))}
                      </select>
                      {errors.cancelBeforeDays ? (
                        <p className="text-xs font-normal leading-normal text-danger">
                          {errors.cancelBeforeDays.message}
                        </p>
                      ) : (
                        <p className="text-xs font-normal leading-normal text-muted">
                          예약일 기준 며칠 전까지 취소할 수 있는지 선택해요. (1일 ~ 14일)
                        </p>
                      )}
                    </div>
                  ) : null}

                  {selected && policy.id === 'MANUAL' ? (
                    <div className="flex w-full flex-col gap-2 overflow-hidden">
                      <label
                        htmlFor="cancel-notice"
                        className="text-sm font-medium leading-normal text-foreground"
                      >
                        취소 안내 문구
                      </label>
                      <textarea
                        id="cancel-notice"
                        maxLength={500}
                        rows={3}
                        className="h-24 w-full resize-none rounded-[10px] border border-border-soft bg-surface p-3.5 text-sm font-normal leading-normal text-foreground outline-none"
                        {...register('cancelNotice')}
                      />
                      <p className="w-full text-right text-xs font-normal leading-normal text-hint">
                        {cancelNotice.length} / 500
                      </p>
                      {errors.cancelNotice ? (
                        <p className="text-xs font-normal leading-normal text-danger">
                          {errors.cancelNotice.message}
                        </p>
                      ) : (
                        <p className="text-xs font-normal leading-normal text-muted">
                          고객이 취소를 요청할 때 모달에 표시돼요.
                        </p>
                      )}
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>

        {errors.root ? (
          <p className="text-sm font-medium text-danger">{errors.root.message}</p>
        ) : null}
        {isSubmitSuccessful && !errors.root ? (
          <p className="text-sm font-medium text-success">취소 정책을 저장했습니다.</p>
        ) : null}
      </section>

      <div className="flex w-full items-start md:justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center overflow-hidden rounded-[10px] bg-accent px-5 py-3.5 text-sm font-medium leading-normal text-white disabled:opacity-60 md:w-auto md:px-[52px]"
        >
          {isSubmitting ? '저장 중…' : '취소 정책 저장'}
        </button>
      </div>
    </form>
  );
}
