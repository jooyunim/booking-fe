import { z } from 'zod';

const signupFormSchema = z
  .object({
    role: z.enum(['CLIENT', 'DESIGNER']),
    email: z.email({ error: '이메일 형식이 올바르지 않습니다.' }),
    password: z.string().min(8, { error: '비밀번호는 8자 이상이어야 합니다.' }),
    passwordConfirm: z.string().min(1, { error: '비밀번호 확인을 입력해 주세요.' }),
    name: z.string().min(1, { error: '이름을 입력해 주세요.' }),
    nickname: z.string().min(1, { error: '닉네임을 입력해 주세요.' }),
    phoneNumber: z
      .string()
      .min(1, { error: '휴대전화를 입력해 주세요.' })
      .regex(/^[0-9+\- ]{8,20}$/, { error: '휴대전화 형식이 올바르지 않습니다.' }),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: '비밀번호가 일치하지 않아요.',
    path: ['passwordConfirm'],
  });

type SignupFormValues = z.infer<typeof signupFormSchema>;

export { signupFormSchema };
export type { SignupFormValues };
