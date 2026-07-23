import type { Post } from "@/types/post";

import { api } from "./api";

export function getPosts(): Promise<Post[]> {
  return api<Post[]>("/posts");
}

export function searchPosts(query: string): Promise<Post[]> {
  return api<Post[]>(`/posts/search?query=${encodeURIComponent(query)}`);
}
