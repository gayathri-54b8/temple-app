import {useNavigate} from "react-router-dom"
import Section from "../Section"
import Sidebar from "../Sidebar"
import "./index.css"

const TemplePage = ()=>{

    const navigate = useNavigate()

const handleLogout = () => {
  localStorage.removeItem("user")   // remove stored user
  navigate("/")                     // go back to login page
}

return(

<div>

<header className="navbar">
<h1>Temples of India</h1>
</header>
<button className="logout-btn" onClick={handleLogout}>
Logout
</button>

<div className="temple-layout">

<div className="main">

<h1>Sri Ranganathar Temple</h1>

<Section
title="Special Features"
content="This temple is known for its beautiful architecture and spiritual significance."
/>

<Section
title="Sthala Puran"
content="Ancient legend describes how Lord Ranganatha manifested here."
/>

<Section
title="Architecture"
content="Temple follows Dravidian architecture with towering gopurams."
/>

<Section
title="Alankar of Deity"
content="Daily decorations of the deity with flowers and ornaments."
/>

<Section
title="Prayers and Benefits"
content="Devotees pray for prosperity, peace, and spiritual upliftment."
/>

<Section
title="Festivals"
content="Major festivals include Vaikunta Ekadasi and Brahmotsavam."
/>

<Section
title="Sodasha Upcharas"
content="Traditional sixteen-step worship rituals performed daily."
/>

<Section
title="Prasadhas"
content="Sacred food offerings distributed to devotees."
/>

<Section
title="Social Activities"
content="Temple supports charity and community welfare programs."
/>

<Section
title="Arjita Seva"
content="Special seva services available for devotees."
/>

</div>

<Sidebar/>

</div>

</div>

)

}

export default TemplePage