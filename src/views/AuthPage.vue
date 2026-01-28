<template>
  <div class="page">
    <div class="card authCard">
      <header class="authHeader">
        <div class="authTitle">
          <span class="icon">{{ mode === 'login' ? 'login' : 'person_add' }}</span>
          <span>{{ mode === 'login' ? 'Login' : 'Create account' }}</span>
        </div>
        <div class="authSubtitle">Use your account to access the calculator.</div>
      </header>

      <div class="tabs">
        <button class="tab" :class="{ active: mode === 'login' }" type="button" @click="mode = 'login'">Login</button>
        <button class="tab" :class="{ active: mode === 'register' }" type="button" @click="mode = 'register'">Register</button>
      </div>

      <form class="form" @submit.prevent="onSubmit">
        <div v-if="mode === 'register'" class="field">
          <label class="label" for="fullName">Full name</label>
          <input id="fullName" v-model.trim="fullName" class="input" autocomplete="name" placeholder="Juan Dela Cruz" />
        </div>

        <div class="field">
          <label class="label" for="username">Username</label>
          <input id="username" v-model.trim="username" class="input" autocomplete="username" placeholder="yourname" />
        </div>

        <div class="field">
          <label class="label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            class="input"
            type="password"
            autocomplete="current-password"
            placeholder="••••"
          />
          <div class="hint" v-if="mode === 'register'">Minimum 4 characters.</div>
        </div>

        <div v-if="error" class="alert" role="alert">{{ error }}</div>
        <div v-if="success" class="success" role="status">{{ success }}</div>

        <button class="primary" type="submit" :disabled="loading">
          {{ loading ? 'Please wait…' : mode === 'login' ? 'Login' : 'Create account' }}
        </button>
      </form>

      <footer class="authFooter">
        <small>Tip: Create an account first, then login.</small>
      </footer>
    </div>
  </div>
</template>

<script>
import { login, register } from '../services/auth'

export default {
  name: 'AuthPage',
  data() {
    return {
      mode: 'login',
      fullName: '',
      username: '',
      password: '',
      loading: false,
      error: '',
      success: ''
    }
  },
  methods: {
    async onSubmit() {
      this.error = ''
      this.success = ''
      this.loading = true
      try {
        if (this.mode === 'register') {
          register({ username: this.username, password: this.password, fullName: this.fullName })
          this.success = 'Account created. You can now log in.'
          this.mode = 'login'
          this.password = ''
          this.$emit('auth-changed')
          return
        }

        login({ username: this.username, password: this.password })
        this.$emit('auth-changed')
        this.$router.push({ name: 'calculator' })
      } catch (e) {
        this.error = e && e.message ? e.message : 'Something went wrong.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.page {
  min-height: calc(100vh - 120px);
  display: grid;
  place-items: center;
}
.authCard {
  width: 100%;
  max-width: 520px;
  padding: 24px;
}
.authHeader {
  text-align: left;
  margin-bottom: 8px;
}
.authTitle {
  font-weight: 900;
  letter-spacing: 0.2px;
  font-size: 22px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.authSubtitle {
  font-size: 13px;
  color: var(--muted);
  margin-top: 2px;
}
.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 16px 0 10px;
}
.tab {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--text);
  padding: 12px 14px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 900;
  font-size: 15px;
}
.tab.active {
  background: rgba(245, 158, 11, 0.18);
  border-color: rgba(245, 158, 11, 0.35);
}
.form {
  display: grid;
  gap: 14px;
  margin-top: 10px;
}
.field {
  display: grid;
  gap: 6px;
  text-align: left;
}
.label {
  font-size: 12px;
  color: #cbd5e1;
}
.input {
  width: 100%;
  padding: 14px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(2, 6, 23, 0.55);
  color: var(--text);
  outline: none;
  font-size: 15px;
}
.input:focus {
  border-color: rgba(245, 158, 11, 0.55);
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.14);
}
.hint {
  font-size: 12px;
  color: var(--muted);
}
.alert {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.25);
  color: #fecaca;
  text-align: left;
}
.success {
  padding: 10px 12px;
  border-radius: 12px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #bbf7d0;
  text-align: left;
}
.primary {
  width: 100%;
  padding: 14px 16px;
  border-radius: 12px;
  border: 0;
  cursor: pointer;
  font-weight: 900;
  font-size: 16px;
  color: #111827;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
}
.primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.authFooter {
  margin-top: 14px;
  color: var(--muted);
}
</style>

