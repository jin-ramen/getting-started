import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    loggedIn: false,
    username: '',
    password: '',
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
  }, 
  persist: true
})