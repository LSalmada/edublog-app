import { useCallback, useState } from 'react';

import { getAdminPosts } from '@/services/posts';
import type { Post } from '@/types/post';

export function useAdminPosts(token: string | undefined) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<Post[]>([]);

  const refreshPosts = useCallback(async () => {
    if (!token) {
      setPosts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      setPosts(await getAdminPosts(token));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Não foi possível carregar as publicações.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { error, loading, posts, refreshPosts };
}
