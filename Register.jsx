import { useState } from "react";
import "../styles/Login.css";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {

const navigate = useNavigate();

const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleRegister=async(e)=>{

e.preventDefault();

try{

await api.post("/auth/register",{

name,
email,
password,
role:"borrower"

});

alert("Registration Successful");

navigate("/login");

}catch(err){

alert("Registration Failed");

console.log(err);

}

};

return(

<div className="login-container">

<div className="login-box">

<h2>Register</h2>

<form onSubmit={handleRegister}>

<input
type="text"
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
required
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<button type="submit">

Register

</button>

</form>

</div>

</div>

);

}

export default Register;