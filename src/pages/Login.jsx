import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { login } from "../auth"

function passwordStrength(password) {
  if (!password) return { label: "Enter a password", score: 0 }
  let score = 0
  if (password.length >= 8) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^A-Za-z0-9]/.test(password)) score++
  return [
    { label: "Weak", score: 1 },
    { label: "Fair", score: 2 },
    { label: "Good", score: 3 },
    { label: "Strong", score: 4 },
  ].find((item) => item.score === score) || { label: "Weak", score: 1 }
}

export default function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const location = useLocation()
  const strength = passwordStrength(password)

  function submit(event) {
    event.preventDefault()
    if (!username.trim()) return setError("Username is required.")
    if (!password) return setError("Password is required.")
    login(username.trim(), remember)
    navigate(location.state?.from?.pathname || "/", { replace: true })
  }

  return (
    <div className="page auth-page">
      <h1>Login</h1>
      <form onSubmit={submit}>
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Username"
          aria-label="Username"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          aria-label="Password"
        />
        <div className="password-strength">Password strength: <strong>{strength.label}</strong></div>
        <label className="remember">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
          Remember me
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
