import { useCallback, useState } from 'react';

import { getTeachers } from '@/services/teachers';
import type { Teacher } from '@/types/teacher';

export function useTeachers(token: string | undefined) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  const refreshTeachers = useCallback(async () => {
    if (!token) {
      setTeachers([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      setTeachers(await getTeachers(token));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Não foi possível carregar os professores.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { error, loading, refreshTeachers, teachers };
}
