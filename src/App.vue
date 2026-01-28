<template>
  <div class="app-shell">
    <AppHeader :session="session" @logout="onLogout" />
    <main class="container">
      <router-view :key="$route.fullPath" @auth-changed="refreshSession" />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { getSession, logout } from './services/auth'

export default {
  name: 'App',
  components: { AppHeader, AppFooter },
  data() {
    return { session: getSession() }
  },
  mounted() {
    window.addEventListener('storage', this.refreshSession)
    this.refreshSession()
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.refreshSession)
  },
  methods: {
    refreshSession() {
      this.session = getSession()
    },
    onLogout() {
      logout()
      this.refreshSession()
      this.$router.push({ name: 'auth' })
    }
  }
}
</script>

<style>
#app {
  font-family: inherit;
}
</style>
