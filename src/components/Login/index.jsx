import {useState} from "react"
import {useNavigate} from "react-router-dom"
import "./index.css"

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    const user = JSON.parse(localStorage.getItem("user"))

    if (user && user.email === email && user.password === password) {
      navigate("/temple")
    } else {
      alert("Invalid credentials")
    }
  }

  return (

    <div className="login-page">

      <div className="login-container">

        <h2 className="login-title">Login</h2>

        <form className="login-form" onSubmit={handleLogin}>

          <input
            className="login-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="login-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-button" type="submit">
            Login
          </button>

        </form>

        <p className="signup-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>
            Create Account
          </span>
        </p>

      </div>

    </div>

  )
}

export default Login