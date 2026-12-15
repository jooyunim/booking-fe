import { z } from 'zod';
import { apiRequest } from '@/lib/api/client';
import { publicUserSchema, type PublicUser } from '@/lib/auth/types';

type LoginBody = {
  email: string;
  password: string;
};

type SignupBody = {
  role: 'CLIENT' | 'DESIGNER';
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
  nickname: string;
  phoneNumber: string;
};

const login = (body: LoginBody): Promise<PublicUser> =>
  apiRequest('/auth/login', publicUserSchema, {
    method: 'POST',
    body,
  });

const signup = (body: SignupBody): Promise<PublicUser> =>
  apiRequest('/auth/signup', publicUserSchema, {
    method: 'POST',
    body,
  });

const fetchMe = (): Promise<PublicUser> =>
  apiRequest('/auth/me', publicUserSchema, {
    method: 'GET',
  });

const logout = (): Promise<null> =>
  apiRequest('/auth/logout', z.null(), {
    method: 'POST',
  });

export { login, signup, fetchMe, logout };
export type { LoginBody, SignupBody };
