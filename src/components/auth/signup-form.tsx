'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Icon } from '@/components/icon';
import { isApiError } from '@/lib/api/client';
import { signup } from '@/lib/auth/api';
import { authErrorMessage } from '@/lib/auth/error-message';
import { signupFormSchema, type SignupFormValues } from '@/lib/auth/signup.schema';
import { meQueryKey } from '@/lib/auth/use-me';

export function SignupForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      role: 'CLIENT',
      email: '',
      password: '',
      passwordConfirm: '',
      name: '',
      nickname: '',
      phoneNumber: '',
    },
  });

  const role = useWatch({ control, name: 'role' });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      const user = await signup({
        role: values.role,
        email: values.email,
        password: values.password,
        passwordConfirm: values.passwordConfirm,
        name: values.name,
        nickname: values.nickname.trim(),
        phoneNumber: values.phoneNumber,
      });
      queryClient.setQueryData(meQueryKey, user);
      router.replace(values.role === 'DESIGNER' ? '/studio/reservations' : '/designers');
      router.refresh();
    } catch (error) {
      if (isApiError(error)) {
        setFormError(authErrorMessage(error.code, error.message));
        return;
      }
      setFormError(authErrorMessage('INTERNAL_ERROR'));
    }
  });

  const fieldError =
    errors.email?.message ??
    errors.password?.message ??
    errors.passwordConfirm?.message ??
    errors.name?.message ??
    errors.phoneNumber?.message ??
    errors.nickname?.message;
  const alertMessage = formError ?? fieldError ?? null;

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="signup-heading"
      className="flex w-full flex-col gap-5 md:max-w-[560px] md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <h1
          id="signup-heading"
          className="text-[26px] font-bold leading-normal text-foreground md:text-[28px]"
        >
          회원가입
        </h1>
        <p className="text-sm leading-normal text-muted">어떤 계정으로 가입할까요?</p>
      </div>

      <fieldset className="flex gap-3 border-0 p-0">
        <legend className="sr-only">계정 유형</legend>
        <button
          type="button"
          aria-pressed={role === 'CLIENT'}
          onClick={() => setValue('role', 'CLIENT', { shouldValidate: true })}
          className={`flex min-w-0 flex-1 flex-col gap-2 rounded-[14px] border p-4 text-left ${
            role === 'CLIENT' ? 'border-accent bg-role-selected' : 'border-border-soft bg-surface'
          }`}
        >
          <span className="flex w-full items-center justify-between">
            <Icon src="/icons/user-role.svg" width={22} height={22} />
            {role === 'CLIENT' ? (
              <span className="flex size-5 items-center justify-center rounded-[10px] border border-accent bg-accent">
                <Icon src="/icons/check-white.svg" width={12} height={12} />
              </span>
            ) : (
              <span
                className="size-5 rounded-[10px] border border-border-soft bg-surface"
                aria-hidden
              />
            )}
          </span>
          <span className="text-base font-bold leading-normal text-foreground">고객</span>
          <span className="text-xs leading-normal text-muted">헤어디자이너를 찾고 예약해요</span>
        </button>
        <button
          type="button"
          aria-pressed={role === 'DESIGNER'}
          onClick={() => setValue('role', 'DESIGNER', { shouldValidate: true })}
          className={`flex min-w-0 flex-1 flex-col gap-2 rounded-[14px] border p-4 text-left ${
            role === 'DESIGNER' ? 'border-accent bg-role-selected' : 'border-border-soft bg-surface'
          }`}
        >
          <span className="flex w-full items-center justify-between">
            <Icon src="/icons/scissors.svg" width={22} height={22} />
            {role === 'DESIGNER' ? (
              <span className="flex size-5 items-center justify-center rounded-[10px] border border-accent bg-accent">
                <Icon src="/icons/check-white.svg" width={12} height={12} />
              </span>
            ) : (
              <span
                className="size-5 rounded-[10px] border border-border-soft bg-surface"
                aria-hidden
              />
            )}
          </span>
          <span className="text-base font-bold leading-normal text-foreground">디자이너</span>
          <span className="text-xs leading-normal text-muted">시술을 등록하고 예약을 관리해요</span>
        </button>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="signup-email"
          className="text-sm font-medium leading-normal text-foreground"
        >
          이메일
        </label>
        <input
          id="signup-email"
          type="email"
          placeholder="example@mood.com"
          autoComplete="email"
          aria-invalid={errors.email ? true : undefined}
          className={`h-12 w-full rounded-[10px] border bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint ${
            errors.email ? 'border-danger' : 'border-border-soft'
          }`}
          {...register('email')}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="signup-password"
          className="text-sm font-medium leading-normal text-foreground"
        >
          비밀번호
        </label>
        <div
          className={`flex h-12 w-full items-center justify-between rounded-[10px] border bg-surface px-3.5 ${
            errors.password ? 'border-danger' : 'border-border-soft'
          }`}
        >
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            placeholder="8자 이상"
            autoComplete="new-password"
            aria-invalid={errors.password ? true : undefined}
            className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none placeholder:text-hint"
            {...register('password')}
          />
          <button
            type="button"
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
            className="shrink-0"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            <Icon src="/icons/eye.svg" width={18} height={18} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="signup-password-confirm"
          className="text-sm font-medium leading-normal text-foreground"
        >
          비밀번호 확인
        </label>
        <div
          className={`flex h-12 w-full items-center justify-between rounded-[10px] border bg-surface px-3.5 ${
            errors.passwordConfirm ? 'border-danger' : 'border-border-soft'
          }`}
        >
          <input
            id="signup-password-confirm"
            type={showPasswordConfirm ? 'text' : 'password'}
            autoComplete="new-password"
            aria-invalid={errors.passwordConfirm ? true : undefined}
            aria-describedby={alertMessage ? 'signup-error' : undefined}
            className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none"
            {...register('passwordConfirm')}
          />
          <button
            type="button"
            aria-label={showPasswordConfirm ? '비밀번호 확인 숨기기' : '비밀번호 확인 표시'}
            className="shrink-0"
            onClick={() => setShowPasswordConfirm((prev) => !prev)}
          >
            <Icon src="/icons/eye.svg" width={18} height={18} />
          </button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-5 md:flex-row md:gap-3">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
          <label
            htmlFor="signup-nickname"
            className="text-sm font-medium leading-normal text-foreground"
          >
            닉네임
          </label>
          <input
            id="signup-nickname"
            type="text"
            placeholder="닉네임"
            autoComplete="nickname"
            className="h-12 w-full rounded-[10px] border border-border-soft bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint"
            {...register('nickname')}
          />
        </div>
        <div className="flex w-full min-w-0 flex-1 flex-col gap-2">
          <label
            htmlFor="signup-name"
            className="text-sm font-medium leading-normal text-foreground"
          >
            이름
          </label>
          <input
            id="signup-name"
            type="text"
            placeholder="이름"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            className={`h-12 w-full rounded-[10px] border bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint ${
              errors.name ? 'border-danger' : 'border-border-soft'
            }`}
            {...register('name')}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="signup-phone"
          className="text-sm font-medium leading-normal text-foreground"
        >
          휴대전화
        </label>
        <input
          id="signup-phone"
          type="tel"
          placeholder="010-0000-0000"
          autoComplete="tel"
          aria-invalid={errors.phoneNumber ? true : undefined}
          className={`h-12 w-full rounded-[10px] border bg-surface px-3.5 text-sm leading-normal text-foreground outline-none placeholder:text-hint ${
            errors.phoneNumber ? 'border-danger' : 'border-border-soft'
          }`}
          {...register('phoneNumber')}
        />
      </div>

      {alertMessage ? (
        <div
          id="signup-error"
          role="alert"
          className="flex w-full items-center gap-2 rounded-[10px] bg-danger-bg px-3.5 py-[11px]"
        >
          <Icon src="/icons/alert.svg" width={16} height={16} />
          <p className="min-w-0 flex-1 text-[13px] font-medium leading-normal text-danger">
            {alertMessage}
          </p>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center rounded-xl bg-accent px-5 py-4 text-base font-medium leading-normal text-white disabled:opacity-60"
      >
        {isSubmitting ? '가입 중…' : '회원가입'}
      </button>

      <p className="flex items-start justify-center gap-2 text-sm leading-normal">
        <span className="text-muted">이미 계정이 있으신가요?</span>
        <Link href="/login" className="font-bold text-brand underline">
          로그인
        </Link>
      </p>
    </form>
  );
}
