import type { Post, PostInput } from "@/types/post";

import { api } from "./api";

export function getPosts(): Promise<Post[]> {
  return api<Post[]>("/posts");
}

export function getPostById(id: string): Promise<Post> {
  return api<Post>(`/posts/${id}`);
}

export function searchPosts(query: string): Promise<Post[]> {
  return api<Post[]>(`/posts/search?query=${encodeURIComponent(query)}`);
}

function authorizationHeaders(token: string) {
  return { Authorization: `Bearer ${token}` };
}

export function getAdminPosts(token: string): Promise<Post[]> {
  return api<Post[]>('/admin/posts', { headers: authorizationHeaders(token) });
}

export function createPost(data: PostInput, token: string): Promise<Post> {
  return api<Post>('/posts', {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'POST',
  });
}

export function deletePost(id: number, token: string): Promise<void> {
  return api<void>(`/posts/${id}`, { headers: authorizationHeaders(token), method: 'DELETE' });
}

export function updatePost(id: number, data: PostInput, token: string): Promise<Post> {
  return api<Post>(`/posts/${id}`, {
    body: JSON.stringify(data),
    headers: { ...authorizationHeaders(token), 'Content-Type': 'application/json' },
    method: 'PUT',
  });
}
