<script setup lang="ts">
import { ref } from 'vue';
import { RouterView, RouterLink } from 'vue-router';
import { defineStore } from 'pinia';

const useUserStore = defineStore('user', {
  state: () => ({
    loggedIn: false,
    username: '',
    password: ''
  }),
  actions: {
    login() {
      if (this.username != '' && this.password != '') {
        this.loggedIn = true;
      }
    },
    logout() {
      this.loggedIn = false;
      this.username = '';
      this.password = '';
    }
  }
})

const userStore = useUserStore();
</script>

<template>
  <div v-if="userStore.loggedIn" className="h-screen flex items-center justify-center">
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <span className="form-label">Username: {{ userStore.username }}</span>
      <span className="form-label">Password: {{ userStore.password }}</span>
      <button className="form-button" @click="userStore.logout">Logout</button>
    </div>
  </div>

  <div v-else>
    <form 
      className="h-screen flex flex-col items-center justify-center gap-2"
      @submit.prevent="userStore.login"
    >
      <input className="form-input" v-model="userStore.username" placeholder="username" />
      <input className="form-input" v-model="userStore.password" placeholder="password" />
      <button className="form-button" type="submit">Login</button>
    </form>
  </div>
</template>
