<template>
  <div class="p-4" style="background-color: #f5f7fa; min-height: 100vh">
    <!-- Title and Logout Button -->
    <div class="flex justify-content-between align-items-center mb-4">
      <!-- Welcome Banner -->

      <h2 class="m-0">📝 My Todos</h2>
      <PrimeButton
        label="Logout"
        icon="pi pi-sign-out"
        class="p-button-danger"
        @click="logout"
      />
    </div>

    <TodoForm @add-todo="fetchTodos" />

    <div v-if="todos.length > 0" class="mt-4 mb-4">
      <div
        v-for="todo in todos"
        :key="todo.id"
        class="p-3 mb-3"
        style="
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
          border-left: 4px solid #42a5f5;
        "
      >
        <div class="flex align-items-center justify-content-between">
          <!-- Left: Checkbox + Editable Title + Badge -->
          <div class="flex align-items-center flex-grow-1">
            <!-- Checkbox -->
            <Checkbox
              :model-value="todo.completed"
              binary
              class="mr-3"
              @update:model-value="handleStatusChange(todo.id, $event)"
            />

            <!-- Editable Title -->
            <span
              v-if="!editingId || editingId !== todo.id"
              :class="{ 'line-through': todo.completed }"
              class="cursor-pointer mr-3 p-text-secondary"
              style="min-width: 100px"
              @click="startEditing(todo.id, todo.title)"
            >
              {{ todo.title }}
            </span>
            <InputText
              v-else
              v-model="editTitle"
              autofocus
              class="mr-3"
              style="min-width: 100px"
              @keyup.enter="saveEdit(todo.id)"
              @blur="saveEdit(todo.id)"
            />

            <!-- Badge -->
            <Badge
              :value="todo.completed ? 'Completed' : 'Pending'"
              :severity="todo.completed ? 'success' : 'warning'"
            />
          </div>

          <!-- Right: Delete Button -->
          <PrimeButton
            icon="pi pi-times"
            class="p-button-rounded p-button-danger"
            text
            @click="deleteTodo(todo.id)"
          />
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center mt-6">
      <i
        class="pi pi-info-circle"
        style="font-size: 2.5rem; color: #adb5bd"
      ></i>
      <p class="mt-3" style="color: #6c757d; font-size: 1.1rem">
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
  clearToken,
} from '../services/todoServices';
import { useToast } from 'primevue/usetoast';
import Badge from 'primevue/badge';
import PrimeButton from 'primevue/button';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'TodoList',
  components: {
    TodoForm,
    Badge,
    PrimeButton,
    Checkbox,
    InputText,
  },
  setup() {
    const todos = ref<Todo[]>([]);
    const toast = useToast();
    const router = useRouter();

    // ... rest of your refs ...
    const editingId = ref<number | null>(null);
    const editTitle = ref('');

    // === Fetch Todos ===
    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        todos.value = data.map(todo => ({
          ...todo,
          completed: Boolean(todo.completed),
        }));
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

    // === All your other methods remain unchanged ===
    const handleStatusChange = async (id: number, rawValue: unknown) => {
      const completed = Boolean(rawValue);
      const todo = todos.value.find(t => t.id === id);
      if (!todo) return;
      if (todo.completed === completed) return;

      const originalValue = todo.completed;
      todo.completed = completed;

      try {
        await updateTodoService(id, { completed });
        toast.add({
          severity: 'success',
          summary: 'Updated',
          detail: completed ? 'Marked as completed!' : 'Marked as pending.',
          life: 1500,
        });
      } catch (err) {
        todo.completed = originalValue;
        console.error('Failed to update todo status:', err);
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update status.',
          life: 2000,
        });
      }
    };

    const startEditing = (id: number, title: string) => {
      editingId.value = id;
      editTitle.value = title;
    };

    const saveEdit = async (id: number) => {
      if (!editingId.value || editingId.value !== id) return;

      const newTitle = editTitle.value.trim();
      if (!newTitle) {
        toast.add({
          severity: 'warn',
          summary: 'Invalid',
          detail: 'Title cannot be empty.',
          life: 2000,
        });
        return;
      }

      const todo = todos.value.find(t => t.id === id);
      if (!todo || todo.title === newTitle) {
        editingId.value = null;
        return;
      }

      const oldTitle = todo.title;
      todo.title = newTitle;

      try {
        await updateTodoService(id, { title: newTitle });
        toast.add({
          severity: 'success',
          summary: 'Updated',
          detail: 'Todo title updated.',
          life: 1500,
        });
      } catch (err) {
        todo.title = oldTitle;
        console.error('Failed to update todo title:', err);
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to update title.',
          life: 2000,
        });
      } finally {
        editingId.value = null;
      }
    };

    const deleteTodo = async (id: number) => {
      const todo = todos.value.find(t => t.id === id);
      if (!todo) return;

      const index = todos.value.findIndex(t => t.id === id);
      todos.value.splice(index, 1);

      try {
        await deleteTodoService(id);
        toast.add({
          severity: 'success',
          summary: 'Deleted',
          detail: 'Todo deleted.',
          life: 1500,
        });
      } catch (err) {
        todos.value.splice(index, 0, todo);
        console.error('Failed to delete todo:', err);
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to delete todo.',
          life: 2000,
        });
      }
    };

    const logout = () => {
      clearToken();
      // No need to clear localStorage username — we're not using it
      toast.add({
        severity: 'info',
        summary: 'Logged Out',
        detail: 'You have been successfully logged out.',
        life: 3000,
      });
      router.push('/login');
    };

    onMounted(fetchTodos);

    return {
      todos,
      editingId,
      editTitle,
      fetchTodos,
      handleStatusChange,
      startEditing,
      saveEdit,
      deleteTodo,
      logout,
    };
  },
});
</script>

<style scoped>
.line-through {
  text-decoration: line-through;
  color: #6c757d;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
