import { api } from '@/services/api';
import type { Student, StudentInput, StudentUpdateInput } from '@/types/student';

function authorizationHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export function getStudents(token: string): Promise<Student[]> {
  return api<Student[]>('/students', { headers: authorizationHeaders(token) });
}

export function createStudent(data: StudentInput, token: string): Promise<Student> {
  return api<Student>('/students', {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'POST',
  });
}

export function updateStudent(id: number, data: StudentUpdateInput, token: string): Promise<Student> {
  return api<Student>(`/students/${id}`, {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'PUT',
  });
}

export function deleteStudent(id: number, token: string): Promise<void> {
  return api<void>(`/students/${id}`, { headers: authorizationHeaders(token), method: 'DELETE' });
}
