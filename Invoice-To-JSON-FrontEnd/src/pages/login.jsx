import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()

  function handleLogin(e){
    e.preventDefault()

    if(username === "admin" && password === "admin123"){

      localStorage.setItem("username", username)
      localStorage.setItem("role", "ADMIN")

      navigate("/admin")

    }
    else if(username === "staff" && password === "staff123"){

      localStorage.setItem("username", username)
      localStorage.setItem("role", "STAFF")

      navigate("/staff")

    }
    else{
      setError("Invalid username or password")
    }

  }

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  )
}

export default Login