import { ref } from 'vue'

export default class Timer {
    public text = ref('')
    private startTime = ref<Date | null>(null)
    private intervalId: number | null = null
    
    public start() {
        this.startTime.value = new Date()
        this.update()
        this.startInterval()
    }

    private update() {
        if (!this.startTime.value) return

        const now = new Date()
        const diffInMs = now.getTime() - this.startTime.value.getTime()
        const diffInMinutes = Math.floor(diffInMs / 60000)

        if (diffInMinutes === 0) {
            this.text.value = 'Just now'
        } else if (diffInMinutes === 1) {
            this.text.value = '1 minute ago'
        } else {
            this.text.value = `${diffInMinutes} minutes ago`
        }
    }

    private startInterval() {
        this.intervalId = window.setInterval(() => {
            this.update()
        }, 60000)
    }

    public stop() {
        if (this.intervalId !== null) {
            clearInterval(this.intervalId)
            this.intervalId = null
        }
    }
}