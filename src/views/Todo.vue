<!-- src/views/Todo.vue -->
<template>
  <div class="min-h-screen w-full p-4">
    <TodoList />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import TodoList from '../components/TodoList.vue';

export default defineComponent({
  components: {
    TodoList,
  },
});
</script>

<style scoped>
.p-button {
  padding: 0.5rem 1rem;
}
</style>
