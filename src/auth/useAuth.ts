// src/composables/useAuth.ts
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import {
  clearToken,
  isTokenExpired,
  setOnTokenExpiredHandler,
} from '../services/todoServices';

export const useAuth = () => {
  const router = useRouter();
  const showReLoginModal = ref(false);
  const lastActivity = ref(Date.now());

  // Track user activity (optional but useful)
  const trackActivity = () => {
    lastActivity.value = Date.now();
  };

  // Attach global activity listeners
  globalThis.addEventListener('click', trackActivity);
  globalThis.addEventListener('keypress', trackActivity);

  const handleTokenExpired = () => {
    clearToken();

    const wasActiveRecently = Date.now() - lastActivity.value < 5 * 60 * 1000; // 5 mins

    if (wasActiveRecently && router.currentRoute.value.name !== 'Login') {
      // Show modal instead of redirecting
      showReLoginModal.value = true;
    } else {
      // Redirect silently
      router.push('/login');
    }
  };

  // Register the handler with the API service
  setOnTokenExpiredHandler(handleTokenExpired);

  const closeReLoginModal = () => {
    showReLoginModal.value = false;
    router.push('/login');
  };

  // Also check token on app init (e.g., after refresh)
  const validateTokenOnStart = () => {
    const token = localStorage.getItem('token');
    if (isTokenExpired(token)) {
      handleTokenExpired();
    }
  };

  return {
    showReLoginModal,
    closeReLoginModal,
    validateTokenOnStart,
  };
};
