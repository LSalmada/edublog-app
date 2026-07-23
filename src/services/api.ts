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
    throw new Error('Não foi possível carregar as publicações.');
  }

  return response.json() as Promise<T>;
}
