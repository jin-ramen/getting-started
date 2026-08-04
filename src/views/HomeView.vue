<script setup lang="ts">
import { useUserStore } from '../stores/userStore';
import Timer from '../utils/timer';

const userStore = useUserStore();
const timer = new Timer();
</script>

<template>
  <div v-if="userStore.loggedIn" className="flex items-center justify-center px-32 py-64">
    <div className="flex flex-col items-center justify-center gap-2">
      <span className="form-label">Username: {{ userStore.username }}</span>
      <span className="form-label">Password: {{ userStore.password }}</span>
      <button className="form-button" @click="userStore.logout(); timer.stop()">Logout</button>
      <p className="text-center text-gray-400 mt-2">Logged in for: {{ timer.text.value }}</p>
    </div>
  </div>

  <div v-else>
    <form 
      className="flex flex-col items-center justify-center gap-2 px-32 py-64"
      @submit.prevent="userStore.login(); timer.start()"
    >
      <input className="form-input" v-model="userStore.username" placeholder="username" />
      <input className="form-input" v-model="userStore.password" placeholder="password" />
      <button className="form-button" type="submit">Login</button>
    </form>
  </div>
</template>
