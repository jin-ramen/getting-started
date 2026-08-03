<script setup lang="ts">
import { useUserStore } from '../stores/userStore';
const userStore = useUserStore();
</script>

<template>
    <section class="flex items-center justify-center px-32 py-64">
        <h1>Hello, {{ userStore.username }}!</h1>
    </section>
</template>