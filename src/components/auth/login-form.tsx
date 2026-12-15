'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Icon } from '@/components/icon';
import { isApiError } from '@/lib/api/client';
import { login } from '@/lib/auth/api';
import { authErrorMessage } from '@/lib/auth/error-message';
import { loginFormSchema, type LoginFormValues } from '@/lib/auth/login.schema';
import { safeNextPath } from '@/lib/auth/safe-next-path';
import { meQueryKey } from '@/lib/auth/use-me';

type LoginFormProps = {
  nextPath?: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      const user = await login(values);
      queryClient.setQueryData(meQueryKey, user);
      router.replace(safeNextPath(nextPath));
      router.refresh();
    } catch (error) {
      if (isApiError(error)) {
        setFormError(authErrorMessage(error.code, error.message));
        return;
      }
      setFormError(authErrorMessage('INTERNAL_ERROR'));
    }
  });

  const emailInvalid = Boolean(errors.email);
  const passwordInvalid = Boolean(errors.password);
  const showAlert = Boolean(formError || emailInvalid || passwordInvalid);
  const alertMessage = formError ?? errors.email?.message ?? errors.password?.message ?? null;

  return (
    <form
      onSubmit={onSubmit}
      aria-labelledby="login-heading"
      className="flex w-full flex-col gap-5 md:max-w-[440px] md:rounded-[20px] md:border md:border-border md:bg-surface md:p-10"
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <h1
          id="login-heading"
          className="text-[26px] font-bold leading-normal text-foreground md:text-[28px]"
        >
          로그인
        </h1>
        <p className="text-sm leading-normal text-muted">나에게 맞는 헤어디자이너를 만나보세요.</p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="login-email" className="text-sm font-medium leading-normal text-foreground">
          이메일
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          aria-invalid={emailInvalid || undefined}
          aria-describedby={showAlert ? 'login-error' : undefined}
          className={`h-12 w-full rounded-[10px] border bg-surface px-3.5 text-sm leading-normal text-foreground outline-none ${
            emailInvalid || formError ? 'border-danger' : 'border-border-soft'
          }`}
          {...register('email')}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="login-password"
          className="text-sm font-medium leading-normal text-foreground"
        >
          비밀번호
        </label>
        <div
          className={`flex h-12 w-full items-center justify-between rounded-[10px] border bg-surface px-3.5 ${
            passwordInvalid || formError ? 'border-danger' : 'border-border-soft'
          }`}
        >
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            aria-invalid={passwordInvalid || undefined}
            aria-describedby={showAlert ? 'login-error' : undefined}
            className="min-w-0 flex-1 bg-transparent text-sm leading-normal text-foreground outline-none"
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

      {showAlert && alertMessage ? (
        <div
          id="login-error"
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
        {isSubmitting ? '로그인 중…' : '로그인'}
      </button>

      <p className="flex items-start justify-center gap-2 text-sm leading-normal">
        <span className="text-muted">아직 회원이 아니신가요?</span>
        <Link href="/signup" className="font-bold text-brand underline">
          회원가입
        </Link>
      </p>
    </form>
  );
}
