// src/router/index.ts
import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from 'vue-router';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import Todos from '../views/Todo.vue';
import { isTokenExpired } from '../services/todoServices';

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/todos' },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  {
    path: '/todos',
    name: 'Todos',
    component: Todos,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('token');
    if (!token || isTokenExpired(token)) {
      next('/login');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;
