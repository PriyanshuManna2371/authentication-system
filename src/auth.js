const SESSION_KEY = "authentication-system-session"
const REMEMBER_KEY = "authentication-system-remember"

export function createDemoToken(username) {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }))
  const payload = btoa(JSON.stringify({
    sub: username,
    exp: Date.now() + 8 * 60 * 60 * 1000,
  }))
  return `${header}.${payload}.demo-signature`
}

export function getSession() {
  return localStorage.getItem(SESSION_KEY) ||
    sessionStorage.getItem(SESSION_KEY)
}

export function login(username, remember) {
  const session = JSON.stringify({
    username,
    token: createDemoToken(username),
  })

  sessionStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(REMEMBER_KEY)

  if (remember) {
    localStorage.setItem(SESSION_KEY, session)
    localStorage.setItem(REMEMBER_KEY, "true")
  } else {
    sessionStorage.setItem(SESSION_KEY, session)
  }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
  localStorage.removeItem(REMEMBER_KEY)
  sessionStorage.removeItem(SESSION_KEY)
}

export function getUsername() {
  const session = getSession()
  return session ? JSON.parse(session).username : ""
}
