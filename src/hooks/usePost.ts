import { useCallback, useEffect, useState } from 'react';

import { getPostById } from '@/services/posts';
import type { Post } from '@/types/post';

type PostState = {
  error: string | null;
  loading: boolean;
  post: Post | null;
};

export function usePost(id: string) {
  const [state, setState] = useState<PostState>({ error: null, loading: true, post: null });

  const fetchPost = useCallback(async () => {
    if (!id) {
      setState({ error: 'Publicação inválida.', loading: false, post: null });
      return;
    }

    try {
      setState((current) => ({ ...current, error: null, loading: true }));
      const post = await getPostById(id);
      setState({ error: null, loading: false, post });
    } catch {
      setState({
        error: 'Não conseguimos carregar esta publicação agora. Tente novamente.',
        loading: false,
        post: null,
      });
    }
  }, [id]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  return { ...state, refreshPost: fetchPost };
}
