<template>
  <li>
    <input
      v-model="localTodo.completed"
      type="checkbox"
      @change="toggleCompleted"
    />

    <span
      :style="{ textDecoration: localTodo.completed ? 'line-through' : 'none' }"
    >
      {{ localTodo.title }}
    </span>

    <button @click="deleteThis">Delete</button>
  </li>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

import type { PropType } from 'vue';

import type { Todo } from '../interfaces/todo';

import { updateTodo, deleteTodo } from '../services/todoServices';

export default defineComponent({
  name: 'TodoItem',

  props: {
    todo: {
      type: Object as PropType<Todo>,

      required: true,
    },
  },

  emits: ['update-todo', 'delete-todo'],

  setup(props, { emit }) {
    const localTodo = ref<Todo>({ ...props.todo });

    const toggleCompleted = async () => {
      await updateTodo(localTodo.value.id, {
        completed: localTodo.value.completed,
      });

      emit('update-todo');
    };

    const deleteThis = async () => {
      await deleteTodo(localTodo.value.id);

      emit('delete-todo');
    };

    return { localTodo, toggleCompleted, deleteThis };
  },
});
</script>
