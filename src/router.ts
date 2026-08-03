import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from './views/HomeView.vue'
import { useUserStore } from './stores/userStore';

export const router = createRouter({
  history: createMemoryHistory(),
    routes: [
    { 
      path: '/', 
      component: HomeView 
    },
    {
      path: '/profile',
      component: () => import('./views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/fetch',
      component: () => import('./views/FetchView.vue'),
    }
  ]
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore();
  
  if (to.meta.requiresAuth && !userStore.loggedIn) {
    next('/');
  } else {
    next();
  }
})