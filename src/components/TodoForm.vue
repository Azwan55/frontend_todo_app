<template>
  <div class="p-mb-4 p-d-flex p-ai-center p-jc-center">
    <InputText
      v-model="title"
      placeholder="Add a new todo..."
      class="p-mr-2"
      @keyup.enter="submit"
    />
    <Button label="Add" icon="pi pi-plus" @click="submit" />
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
