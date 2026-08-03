<!-- src/App.vue -->
<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useUserStore } from './stores/userStore'

const userStore = useUserStore()
</script>

<template>
  <header className="flex items-center justify-between px-128 py-4 bg-gray-200">
    <RouterLink to="/" class="form-button">Home</RouterLink>
    <RouterLink 
      to="/profile" 
      :className="userStore.loggedIn ? 'form-button' : 'form-button-disabled'"
    >
      Profile
    </RouterLink>
  </header>

  <main>
    <RouterView />
  </main>

  <footer className="flex min-h-60 items-center justify-center bg-amber-600">
    <h1 className="text-white text-8xl font-black">Footer</h1>
  </footer>
</template>
