// src/services/todoServices.ts
import axios from 'axios';
import type { Todo, TodoUpdateRequest } from '../interfaces/todo';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

let token = localStorage.getItem('token');
if (token) {
  api.defaults.headers.Authorization = `Bearer ${token}`;
}

export const setToken = (newToken: string) => {
  token = newToken;
  localStorage.setItem('token', token);
  api.defaults.headers.Authorization = `Bearer ${token}`;
};

export const clearToken = () => {
  token = null;
  localStorage.removeItem('token');
  delete api.defaults.headers.Authorization;
};

// Safely decode JWT payload (handles URL-safe base64)
function parseJwt(token: string) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;

    // Convert Base64URL to Base64
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = atob(base64);
    const jsonPayload = decodeURIComponent(
      decoded
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

// Helper: Check if token is expired or invalid
export const isTokenExpired = (token: string | null | undefined): boolean => {
  if (!token || typeof token !== 'string') {
    return true; // no token → treat as expired
  }

  const payload = parseJwt(token);
  if (!payload || typeof payload.exp !== 'number') {
    return true; // invalid payload
  }

  return Date.now() >= payload.exp * 1000;
};

// Global response interceptor for 401 (Unauthorized)
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      onTokenExpired();
    }
    return Promise.reject(error);
  }
);

// Handler for token expiration — will be set by auth composable
let onTokenExpired: () => void = () => {
  clearToken();
  window.location.href = '/login'; // fallback redirect
};

export const setOnTokenExpiredHandler = (handler: () => void) => {
  onTokenExpired = handler;
};

// API methods
export const getTodos = async (): Promise<Todo[]> => {
  const res = await api.get('/todos');
  return res.data;
};

export const addTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const res = await api.post('/todos', todo);
  return res.data;
};

export const updateTodo = async (
  id: number,
  updateRequest: TodoUpdateRequest
): Promise<Todo> => {
  const res = await api.patch(`/todos/${id}`, updateRequest);
  return res.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await api.delete(`/todos/${id}`);
};
