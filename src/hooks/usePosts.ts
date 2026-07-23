import { useCallback, useEffect, useState } from 'react';

import { getPosts, searchPosts } from '@/services/posts';
import type { Post } from '@/types/post';

type PostsState = {
  posts: Post[];
  loading: boolean;
  error: string | null;
};

export function usePosts(query: string) {
  const [state, setState] = useState<PostsState>({ posts: [], loading: true, error: null });

  const fetchPosts = useCallback(async () => {
    try {
      setState((current) => ({ ...current, loading: true, error: null }));
      const posts = query.trim() ? await searchPosts(query.trim()) : await getPosts();
      setState({ posts, loading: false, error: null });
    } catch {
      setState((current) => ({
        ...current,
        loading: false,
        error: 'Não conseguimos carregar as publicações agora. Verifique sua conexão e tente novamente.',
      }));
    }
  }, [query]);

  useEffect(() => {
    const timeout = setTimeout(fetchPosts, query ? 350 : 0);
    return () => clearTimeout(timeout);
  }, [fetchPosts, query]);

  return { ...state, refreshPosts: fetchPosts };
}
