<template>
  <div>
    <h1>Login</h1>
    <input v-model="username" placeholder="Username" />
    <input v-model="password" type="password" placeholder="Password" />
    <button @click="login">Login</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import axios from 'axios';
import { setToken } from '../services/todoServices';
import { useRouter } from 'vue-router';

export default defineComponent({
  setup() {
    const username = ref('');
    const password = ref('');
    const router = useRouter();

    const login = async () => {
      try {
        const res = await axios.post('http://localhost:8080/api/auth/login', {
          username: username.value,
          password: password.value
        });
        const token = res.data.token;
        setToken(token); // set token in service
        router.push('/todos'); // redirect to todos page
      } catch (err) {
        alert('Login failed');
      }
    };

    return { username, password, login };
  }
});
</script>
