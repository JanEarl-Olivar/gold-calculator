import { createRouter, createWebHashHistory } from 'vue-router'
import AuthPage from '../views/AuthPage.vue'
import GoldCalculator from '../views/GoldCalculator.vue'
import { isLoggedIn } from '../services/auth'

const routes = [
  { path: '/', redirect: '/auth' },
  { path: '/auth', name: 'auth', component: AuthPage, meta: { guestOnly: true } },
  { path: '/calculator', name: 'calculator', component: GoldCalculator, meta: { requiresAuth: true } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to) => {
  const loggedIn = isLoggedIn()
  if (to.meta && to.meta.requiresAuth && !loggedIn) return { name: 'auth' }
  if (to.meta && to.meta.guestOnly && loggedIn) return { name: 'calculator' }
  return true
})

export default router

