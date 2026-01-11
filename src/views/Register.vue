<!-- src/views/Register.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Create Account</h1>
        <p class="text-gray-600 mt-2">Join to manage your todos</p>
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

        <div class="mb-4">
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

        <div class="mb-6">
          <label class="block text-gray-700 text-sm font-medium mb-1"
            >Confirm Password</label
          >
          <InputText
            v-model="confirmPassword"
            type="password"
            placeholder="Confirm password"
            class="w-full p-inputtext-sm"
          />
        </div>

        <PrimeButton
          label="Sign Up"
          class="w-full p-button-lg p-button-primary mb-4"
          :loading="loading"
          @click="register"
        />

        <div class="text-center text-gray-600">
          Already have an account?
          <router-link
            to="/login"
            class="text-blue-600 font-medium hover:underline"
          >
            Sign in
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import InputText from 'primevue/inputtext';
import PrimeButton from 'primevue/button';

export default defineComponent({
  components: {
    InputText,
    PrimeButton,
  },
  setup() {
    const username = ref('');
    const password = ref('');
    const confirmPassword = ref('');
    const loading = ref(false);
    const router = useRouter();
    const toast = useToast();

    const register = async () => {
      if (password.value !== confirmPassword.value) {
        toast.add({
          severity: 'warn',
          summary: 'Password Mismatch',
          detail: 'Passwords do not match',
          life: 3000,
        });
        return;
      }

      if (username.value.trim().length < 3) {
        toast.add({
          severity: 'warn',
          summary: 'Invalid Username',
          detail: 'Username must be at least 3 characters',
          life: 3000,
        });
        return;
      }

      loading.value = true;
      try {
        const response = await axios.post(
          'http://localhost:8080/api/auth/register',
          {
            username: username.value,
            password: password.value,
          }
        );

        //  Success: response.data is "User registered successfully" (string)
        toast.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Account created! Redirecting to login...',
          life: 3000,
        });
        setTimeout(() => router.push('/login'), 1500);
      } catch (err) {
        let message = 'Registration failed. Please try again.';

        if (axios.isAxiosError(err)) {
          // Handle plain text error from Spring Boot
          if (err.response?.data && typeof err.response.data === 'string') {
            message = err.response.data; // e.g., "Username already taken"
          }
          console.error('Registration error:', err);
        } else {
          message =
            'Unable to connect to the server. Please check your connection.';
          console.error('Network error:', err);
        }

        toast.add({
          severity: 'error',
          summary: 'Registration Failed',
          detail: message,
          life: 5000,
        });
      } finally {
        loading.value = false;
      }
    };
    return {
      username,
      password,
      confirmPassword,
      loading,
      register,
    };
  },
});
</script>
