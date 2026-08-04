<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Timer from '../utils/timer'

interface FoaasResponse {
    message: string
    subtitle: string
}

const inputValue = ref('/everyone/Jin')
const data = ref<FoaasResponse | null>(null)
const loading = ref(false)
const timer = new Timer()

const onSubmit = async () => {
    if (!inputValue.value.trim()) return
    
    try {
        loading.value = true
        data.value = null
        
        const response = await fetch(`/api${inputValue.value}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            },
        })

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`)
        }

        const res: FoaasResponse = await response.json()
        console.log('Fetched data:', res)
        data.value = res
        timer.start()
        
    } catch (error) {
        console.error('Error fetching data:', error)
    } finally {
        loading.value = false
    }
}

onUnmounted(() => {
    timer.stop()
})
</script>

<template>
    <div v-if="data" class="flex flex-col items-center justify-center gap-4 px-32 py-64">
        <span class="form-label text-xl font-bold">Fetched Data:</span>
        <p class="text-center italic">{{ data.message }}</p>
        <p class="text-center text-gray-500">- {{ data.subtitle }}</p>
        <button class="form-button mt-4 border px-4 py-2 rounded" @click="data = null">Try Another Path</button>
        <p class="text-center text-gray-400 mt-2">Last Fetched: {{ timer.text.value }}</p>
    </div>

    <div v-else class="flex items-center justify-center px-32 py-64">
        <form @submit.prevent="onSubmit" class="flex flex-col items-center justify-center gap-4">
            <label class="form-label font-medium text-sm text-gray-600">FOAAS Endpoint Path:</label>
            <input 
                class="form-input border rounded px-3 py-1.5" 
                v-model="inputValue" 
                placeholder="e.g., everyone/YourName" 
                :disabled="loading"
            />
            <button class="form-button bg-blue-500 text-white px-4 py-2 rounded" type="submit" :disabled="loading">
                {{ loading ? 'Fetching...' : 'Submit Request' }}
            </button>
        </form>
    </div>
</template>
