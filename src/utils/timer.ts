import { ref } from 'vue'

export default class Timer {
    public text = ref('')
    private startTime = ref<Date | null>(null)
    private intervalId: number | null = null

    constructor() {
        // Automatically resume if a start time exists in storage
        const savedTime = localStorage.getItem('timer_start_time')
        if (savedTime) {
            this.startTime.value = new Date(savedTime)
            this.update()
            this.startInterval()
        }
    }
    
    public start() {
        const now = new Date()
        this.startTime.value = now
        localStorage.setItem('timer_start_time', now.toISOString())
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
        // Clear any existing interval to prevent memory leaks
        this.stopInterval() 
        this.intervalId = window.setInterval(() => {
            this.update()
        }, 60000)
    }

    private stopInterval() {
        if (this.intervalId !== null) {
            clearInterval(this.intervalId)
            this.intervalId = null
        }
    }

    public stop() {
        this.stopInterval()
        this.startTime.value = null
        localStorage.removeItem('timer_start_time')
        this.text.value = ''
    }
}
