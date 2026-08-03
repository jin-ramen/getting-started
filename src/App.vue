<!-- src/App.vue -->
<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useUserStore } from './stores/userStore'

const userStore = useUserStore()
</script>

<template>
  <div class="fixed top-0 left-0 right-0 z-10">
    <header className="flex items-center justify-between px-128 py-4 bg-gray-200">
      <RouterLink to="/" class="form-button">Home</RouterLink>
      <RouterLink 
        to="/profile" 
        :className="userStore.loggedIn ? 'form-button' : 'form-button-disabled'"
      >
        Profile
      </RouterLink>
    </header>
  </div>

  <main>
    <RouterView />
  </main>
</template>
