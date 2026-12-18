import { Link, useNavigate } from "react-router-dom"
import { getSession, getUsername, logout } from "../auth"

export default function Navbar() {
  const navigate = useNavigate()
  const authenticated = Boolean(getSession())

  function signOut() {
    logout()
    navigate("/login")
  }

  return (
    <nav>
      <h2>Task Manager</h2>
      {authenticated && (
        <>
          <Link to="/">Dashboard</Link>
          <Link to="/tasks">Tasks</Link>
          <Link to="/add-task">Add Task</Link>
          <Link to="/completed">Completed Tasks</Link>
          <span className="nav-user">Hi, {getUsername()}</span>
          <button className="nav-button" type="button" onClick={signOut}>Logout</button>
        </>
      )}
      {!authenticated && <Link to="/login">Login</Link>}
    </nav>
  )
}
