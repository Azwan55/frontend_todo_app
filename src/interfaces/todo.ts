export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  username: string;
  // user field exists in backend, but frontend doesn't need it
}

export interface TodoUpdateRequest {
  title?: string;
  completed?: boolean;
  username?: string;
}
