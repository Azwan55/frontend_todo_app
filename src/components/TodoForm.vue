<template>
  <div
    class="flex justify-content-between align-items-center mb-4"
    style="
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
      padding: 1rem; /* Optional: add inner padding to container */
    "
  >
    <!-- Full-width input with right margin -->
    <InputText
      v-model="title"
      placeholder="Add a new todo..."
      class="flex-grow-1 mr-2"
      style="min-width: 0"
      @keyup.enter="submit"
    />

    <!-- Fixed-size button -->
    <PrimeButton label="Add" icon="pi pi-plus" @click="submit" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { addTodo } from '../services/todoServices';
import type { Todo } from '../interfaces/todo';
import { useToast } from 'primevue/usetoast';

export default defineComponent({
  name: 'TodoForm',
  emits: ['add-todo'],
  setup(_, { emit }) {
    const title = ref('');
    const toast = useToast();

    const submit = async () => {
      if (!title.value.trim()) {
        toast.add({
          severity: 'warn',
          summary: 'Warning',
          detail: 'Title cannot be empty',
          life: 2000,
        });
        return;
      }
      try {
        await addTodo({
          title: title.value,
          completed: false,
        } as Partial<Todo>);
        emit('add-todo');
        title.value = '';
      } catch (err) {
        toast.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to add todo',
          life: 2000,
        });
      }
    };

    return { title, submit };
  },
});
</script>
