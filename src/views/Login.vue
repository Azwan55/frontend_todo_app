<!-- src/views/Login.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Welcome Back</h1>
        <p class="text-gray-600 mt-2">Sign in to continue your todo list</p>
      </div>

      <Toast />

      <div class="bg-white p-6 rounded-xl shadow-md">
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-medium mb-1"
            >Username</label
          >
          <InputText
            v-model="username"
            placeholder="Enter username"
            class="w-full p-inputtext-sm"
          />
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 text-sm font-medium mb-1"
            >Password</label
          >
          <InputText
            v-model="password"
            type="password"
            placeholder="Enter password"
            class="w-full p-inputtext-sm"
          />
        </div>

        <PrimeButton
          label="Sign In"
          class="w-full p-button-lg p-button-primary mb-4"
          :loading="loading"
          @click="login"
        />

        <div class="text-center text-gray-600">
          Don't have an account?
          <router-link
            to="/register"
            class="text-blue-600 font-medium hover:underline"
          >
            Create one
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { setToken } from '../services/todoServices';
import { useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import InputText from 'primevue/inputtext';
import PrimeButton from 'primevue/button';
import axios from 'axios';

export default defineComponent({
  components: {
    InputText,
    PrimeButton,
  },
  setup() {
    const username = ref('');
    const password = ref('');
    const loading = ref(false);
    const router = useRouter();
    const toast = useToast();

    const login = async () => {
      loading.value = true;
      try {
        const res = await axios.post('http://localhost:8080/api/auth/login', {
          username: username.value,
          password: password.value,
        });
        const token = res.data.token;
        setToken(token);

        toast.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Login successful!',
          life: 3000,
        });

        router.push('/todos');
      } catch (err) {
        // ✅ Type-safe error handling
        if (axios.isAxiosError(err)) {
          const message =
            err.response?.data?.message || 'Invalid username or password';
          toast.add({
            severity: 'error',
            summary: 'Error',
            detail: message,
            life: 5000,
          });
          console.error('Login failed:', err);
        } else {
          // Non-Axios error (e.g., DNS failure, no internet)
          toast.add({
            severity: 'error',
            summary: 'Network Error',
            detail: 'Please check your connection and try again.',
            life: 5000,
          });
          console.error('Network error:', err);
        }
      } finally {
        loading.value = false;
      }
    };

    return {
      username,
      password,
      loading,
      login,
    };
  },
});
</script>
