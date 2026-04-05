import {useState} from "react"
import {useNavigate} from "react-router-dom"
import "./index.css"

const Signup = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleSignup = (e) => {
    e.preventDefault()

    if(username === "" || email === "" || password === ""){
      alert("Please fill all fields")
      return
    }

    const user = {username, email, password}

    localStorage.setItem("user", JSON.stringify(user))

    alert("Signup Successful")

    navigate("/")
  }

  return (

    <div className="signup-page">

      <div className="signup-container">

        <h2 className="signup-title">Create Account</h2>

        <form className="signup-form" onSubmit={handleSignup}>

          <input
            className="signup-input"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />

          <input
            className="signup-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            className="signup-input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button className="signup-button" type="submit">
            Signup
          </button>

        </form>

        <p className="login-link">
          Already have an account? 
          <span onClick={()=>navigate("/")}> Login</span>
        </p>

      </div>

    </div>

  )
}

export default Signup