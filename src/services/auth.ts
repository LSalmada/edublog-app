import { api } from '@/services/api';
import type { AuthSession, LoginCredentials } from '@/types/auth';

export async function loginTeacher(credentials: LoginCredentials): Promise<AuthSession> {
  const session = await api<AuthSession>('/auth/login', {
    body: JSON.stringify(credentials),
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
  });

  if (session.user.role !== 'teacher') {
    throw new Error('Esta área é exclusiva para professores.');
  }

  return session;
}
