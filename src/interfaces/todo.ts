export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  // user field exists in backend, but frontend doesn't need it
}

export interface TodoUpdateRequest {
  title?: string;
  completed?: boolean;
}
