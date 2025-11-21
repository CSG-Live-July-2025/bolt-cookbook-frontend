const API_URL = import.meta.env.VITE_API_URL;

export const getToken = (): string | null => {
  return localStorage.getItem('jwt');
};

export const setToken = (token: string): void => {
  localStorage.setItem('jwt', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('jwt');
};

const getHeaders = (): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
};

export const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<any> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.errors?.join(', ') || 'Request failed');
  }

  return data;
};
