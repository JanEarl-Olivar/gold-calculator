const USERS_KEY = 'gc_users_v1'
const SESSION_KEY = 'gc_session_v1'

function safeJsonParse(value, fallback) {
  try {
    return JSON.parse(value)
  } catch (e) {
    return fallback
  }
}

export function getUsers() {
  const raw = localStorage.getItem(USERS_KEY)
  const users = safeJsonParse(raw, [])
  return Array.isArray(users) ? users : []
}

function setUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  const session = safeJsonParse(raw, null)
  if (!session || typeof session !== 'object') return null
  if (!session.username) return null
  return session
}

function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function isLoggedIn() {
  return !!getSession()
}

export function register({ username, password, fullName }) {
  const u = (username || '').trim()
  const p = password || ''
  const n = (fullName || '').trim()

  if (!u) throw new Error('Username is required.')
  if (u.length < 3) throw new Error('Username must be at least 3 characters.')
  if (!p) throw new Error('Password is required.')
  if (p.length < 4) throw new Error('Password must be at least 4 characters.')
  if (!n) throw new Error('Full name is required.')

  const users = getUsers()
  const exists = users.some(x => (x.username || '').toLowerCase() === u.toLowerCase())
  if (exists) throw new Error('That username is already registered.')

  users.push({
    username: u,
    password: p, // demo-only (no hashing). For real apps, do not store plaintext passwords.
    fullName: n,
    createdAt: new Date().toISOString()
  })
  setUsers(users)
  return { username: u, fullName: n }
}

export function login({ username, password }) {
  const u = (username || '').trim()
  const p = password || ''
  if (!u || !p) throw new Error('Username and password are required.')

  const users = getUsers()
  const user = users.find(x => (x.username || '').toLowerCase() === u.toLowerCase())
  if (!user) throw new Error('Invalid username or password.')
  if (user.password !== p) throw new Error('Invalid username or password.')

  const session = { username: user.username, fullName: user.fullName, loggedInAt: new Date().toISOString() }
  setSession(session)
  return session
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

