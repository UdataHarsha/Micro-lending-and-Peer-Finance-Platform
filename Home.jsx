import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

function Home() {

const navigate=useNavigate();

return (

<div className="home">

<h1>💰 Micro-Lending & Peer Finance Platform</h1>

<p>Borrow Smart. Lend Securely.</p>

<button
className="btn"
onClick={()=>navigate("/login")}
>
Login
</button>

<button
className="btn"
onClick={()=>navigate("/register")}
>
Register
</button>

</div>

);

}

export default Home;