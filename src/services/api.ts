const API_URL = 'https://edublog-api.fly.dev';

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null) as { error?: string; message?: string } | null;
    throw new Error(error?.message ?? error?.error ?? 'Não foi possível concluir esta solicitação.');
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}
