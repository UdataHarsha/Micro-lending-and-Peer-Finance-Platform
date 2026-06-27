import { useState } from "react";
import "../styles/Login.css";
import api from "../services/api";

function Login() {

const[email,setEmail]=useState("");
const[password,setPassword]=useState("");

const handleLogin=async(e)=>{

e.preventDefault();

try{

const res=await api.post("/auth/login",{

email,
password

});

localStorage.setItem("token",res.data.token);
localStorage.setItem("user",JSON.stringify(res.data.user));

alert("Login Successful");

window.location.href="/dashboard";
}
catch(err){
console.log(err);
alert("Login Failed");

}

};

return(

<div className="login-container">

<div className="login-box">

<h2>Login</h2>

<form onSubmit={handleLogin}>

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

Login

</button>

</form>

</div>

</div>

);

}

export default Login;