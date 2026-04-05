import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "./components/Login"
import Signup from "./components/Signup"
import Templepage from "./components/Templepage"


function App() {
  

  return (
    <BrowserRouter>

    <Routes>

    <Route path="/" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/temple" element={<Templepage/>}/>

    </Routes>

    </BrowserRouter>

  )
}

export default App
