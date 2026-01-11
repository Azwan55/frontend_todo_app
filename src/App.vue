<!-- src/App.vue -->
<template>
  <div id="app" class="bg-gray-50">
    <router-view />

    <!-- Re-login Modal using PrimeVue Dialog -->
    <PrimeDialog
      v-model:visible="showReLoginModal"
      :modal="true"
      :closable="false"
      :dismissable-mask="false"
      header="Session Expired"
      class="relogin-dialog"
    >
      <div class="p-4 text-center">
        <i class="pi pi-lock text-5xl text-gray-500 mb-4 block"></i>
        <p class="text-lg text-gray-700 mb-6">
          Your session has expired.<br />
          Please log in again to continue.
        </p>
        <PrimeButton
          label="Go to Login"
          icon="pi pi-arrow-right"
          icon-pos="right"
          class="p-button-lg p-button-primary w-full md:w-auto"
          @click="closeReLoginModal"
        />
      </div>
    </PrimeDialog>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue';
import { useAuth } from './auth/useAuth';
import Dialog from 'primevue/dialog';
import Button from 'primevue/button';

export default defineComponent({
  name: 'App',
  components: {
    PrimeDialog: Dialog,
    PrimeButton: Button,
  },
  setup() {
    const { showReLoginModal, closeReLoginModal, validateTokenOnStart } =
      useAuth();

    onMounted(() => {
      validateTokenOnStart();
    });

    return {
      showReLoginModal,
      closeReLoginModal,
    };
  },
});
</script>

<style>
/* Ensure full height and reset margins */
html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
}

#app {
  min-height: 100vh;
}
</style>

<style scoped>
.relogin-dialog :deep(.p-dialog-content) {
  padding: 0;
}
@media (max-width: 640px) {
  .relogin-dialog :deep(.p-dialog) {
    width: 90vw;
  }
}
</style>
