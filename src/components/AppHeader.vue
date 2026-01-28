<template>
  <header class="header">
    <div class="inner">
      <div class="brand" role="button" tabindex="0" @click="goHome" @keydown.enter="goHome">
        <div class="logo"><span class="icon">workspace_premium</span></div>
        <div class="stack">
          <div class="title">Gold Calculator</div>
          <div v-if="session" class="subtitle">Welcome, {{ sessionName }}</div>
          <div v-else class="subtitle">Register or login to continue</div>
        </div>
      </div>

      <div class="actions">
        <button v-if="session" class="ghost" type="button" @click="$emit('logout')">
          <span class="icon">logout</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',
  props: {
    session: {
      type: Object,
      default: null
    }
  },
  computed: {
    sessionName() {
      return (this.session && this.session.fullName) || (this.session && this.session.username) || 'User'
    }
  },
  methods: {
    goHome() {
      const name = this.session ? 'calculator' : 'auth'
      if (this.$route && this.$route.name === name) return
      this.$router.push({ name })
    }
  }
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: linear-gradient(to bottom, rgba(11, 18, 32, 0.92), rgba(11, 18, 32, 0.55));
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(10px);
}
.inner {
  max-width: 1040px;
  margin: 0 auto;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  user-select: none;
}
.logo {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 800;
  background: linear-gradient(135deg, var(--goldA), var(--goldB));
  color: #111827;
}
.stack {
  display: grid;
  gap: 2px;
}
.title {
  font-weight: 900;
  letter-spacing: 0.2px;
}
.subtitle {
  font-size: 12px;
  color: var(--muted);
}
.ghost {
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
</style>

