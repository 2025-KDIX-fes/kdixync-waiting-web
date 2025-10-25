import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import WaitingPage from './components/WaitingPage.vue'
import ErrorPage from './components/ErrorPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'error',
      component: ErrorPage
    },
    {
      path: '/:uuid',
      name: 'waiting',
      component: WaitingPage,
      props: true
    }
  ]
})

const app = createApp(App)
app.use(router)
app.mount('#app')

