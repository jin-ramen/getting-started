<script setup lang="ts">
import { ref } from 'vue';
import { RouterView, RouterLink } from 'vue-router';

const loggedIn = ref(false);
const username = ref('');
const password = ref('');

const login = () => {
  if (username.value != '' && password.value != '') {
    loggedIn.value = true;
  }
}

const logout = () => {
  loggedIn.value = false;
  username.value = '';
  password.value = '';
}
</script>

<template>
  <div v-if="loggedIn" className="h-screen flex items-center justify-center">
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <span className="form-label">Username: {{ username }}</span>
      <span className="form-label">Password: {{ password }}</span>
      <button className="form-button" @click=logout>Logout</button>
    </div>
  </div>

  <div v-else>
    <form 
      className="h-screen flex flex-col items-center justify-center gap-2"
      @submit.prevent="login"
    >
      <input className="form-input" v-model="username" placeholder="username" />
      <input className="form-input" v-model="password" placeholder="password" />
      <button className="form-button" type="submit">Login</button>
    </form>
  </div>
</template>
