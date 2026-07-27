import { api } from '@/services/api';
import type { Teacher, TeacherInput, TeacherUpdateInput } from '@/types/teacher';

function authorizationHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export function getTeachers(token: string): Promise<Teacher[]> {
  return api<Teacher[]>('/teachers', { headers: authorizationHeaders(token) });
}

export function createTeacher(data: TeacherInput, token: string): Promise<Teacher> {
  return api<Teacher>('/teachers', {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'POST',
  });
}

export function updateTeacher(id: number, data: TeacherUpdateInput, token: string): Promise<Teacher> {
  return api<Teacher>(`/teachers/${id}`, {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'PUT',
  });
}

export function deleteTeacher(id: number, token: string): Promise<void> {
  return api<void>(`/teachers/${id}`, { headers: authorizationHeaders(token), method: 'DELETE' });
}
