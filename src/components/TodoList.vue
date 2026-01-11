<template>
  <div class="p-m-4" style="background-color: #f5f7fa; min-height: 100vh">
    <h2 class="p-text-center p-mb-4">📝 My Todos</h2>

    <TodoForm @add-todo="fetchTodos" />

    <!--  List -->
    <div v-if="todos.length > 0" class="p-mt-4">
      <div
        v-for="todo in todos"
        :key="todo.id"
        class="p-p-3 p-mb-3"
        style="
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
          border-left: 4px solid #42a5f5;
        "
      >
        <div class="p-d-flex p-jc-between p-ai-center">
          <div class="p-d-flex p-ai-center">
            <span :class="{ 'line-through': todo.completed }" class="p-mr-3">
              {{ todo.title }}
            </span>
            <Badge
              :value="todo.completed ? 'Completed' : 'Pending'"
              :severity="todo.completed ? 'success' : 'warning'"
            />
          </div>
          <div>
            <Button
              v-if="!todo.completed"
              icon="pi pi-check"
              class="p-button-rounded p-button-success p-mr-2"
              text
              @click="updateTodo(todo.id)"
            />
            <Button
              icon="pi pi-times"
              class="p-button-rounded p-button-danger"
              text
              @click="deleteTodo(todo.id)"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="p-text-center p-mt-6">
      <i
        class="pi pi-info-circle"
        style="font-size: 2.5rem; color: #adb5bd"
      ></i>
      <p class="p-mt-3" style="color: #6c757d; font-size: 1.1rem">
        No todos yet. Add your first todo above!
      </p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import TodoForm from './TodoForm.vue';
import type { Todo } from '../interfaces/todo';
import {
  getTodos,
  updateTodo as updateTodoService,
  deleteTodo as deleteTodoService,
} from '../services/todoServices';
import { useToast } from 'primevue/usetoast';
import Badge from 'primevue/badge';

export default defineComponent({
  name: 'TodoList',
  components: {
    TodoForm,
    Badge,
  },
  setup() {
    const todos = ref<Todo[]>([]);
    const toast = useToast();

    const fetchTodos = async () => {
      try {
        todos.value = await getTodos();
      } catch (err) {
        console.error('Failed to fetch todos:', err);

        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to fetch todos',
          life: 2000,
        });
      }
    };

    const updateTodo = async (id: number) => {
      try {
        await updateTodoService(id, { completed: true });
        fetchTodos();
        toast.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Todo marked completed',
          life: 1500,
        });
      } catch {
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update todo',
          life: 2000,
        });
      }
    };

    const deleteTodo = async (id: number) => {
      try {
        await deleteTodoService(id);
        fetchTodos();
        toast.add({
          severity: 'success',
          summary: 'Deleted',
          detail: 'Todo deleted',
          life: 1500,
        });
      } catch {
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to delete todo',
          life: 2000,
        });
      }
    };

    onMounted(fetchTodos);

    return { todos, fetchTodos, updateTodo, deleteTodo };
  },
});
</script>

<style scoped>
.line-through {
  text-decoration: line-through;
  color: #6c757d;
}
</style>
