import axios from 'axios';
import type { Todo, TodoUpdateRequest } from '../interfaces/todo';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

let token = localStorage.getItem('token');
if (token) api.defaults.headers.Authorization = `Bearer ${token}`;

export const setToken = (newToken: string) => {
  token = newToken;
  localStorage.setItem('token', token);
  api.defaults.headers.Authorization = `Bearer ${token}`;
};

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

export const deleteTodo = async (id: number): Promise<Todo[]> => {
  const res = await api.delete(`/todos/${id}`);
  return res.data;
};

export default api;
