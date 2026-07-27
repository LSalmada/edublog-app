import { useCallback, useState } from 'react';

import { getStudents } from '@/services/students';
import type { Student } from '@/types/student';

export function useStudents(token: string | undefined) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<Student[]>([]);

  const refreshStudents = useCallback(async () => {
    if (!token) {
      setStudents([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      setStudents(await getStudents(token));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Não foi possível carregar os alunos.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { error, loading, refreshStudents, students };
}
