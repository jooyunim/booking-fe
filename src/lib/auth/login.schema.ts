import { z } from 'zod';

const loginFormSchema = z.object({
  email: z.email({ error: '이메일 형식이 올바르지 않습니다.' }),
  password: z.string().min(1, { error: '비밀번호를 입력해 주세요.' }),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export { loginFormSchema };
export type { LoginFormValues };
