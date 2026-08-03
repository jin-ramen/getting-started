<script setup lang="ts">
import { useUserStore } from '../stores/userStore';
const userStore = useUserStore();
</script>

<template>
    <section class="min-h-screen flex items-center justify-center">
        <h1>Hello, {{ userStore.username }}!</h1>
    </section>
</template>