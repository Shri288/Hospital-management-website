import React, { useState } from "react";
import { Link } from 'react-router-dom';

import './patientlogin.css';
const  Login = () =>{

    const [name,setName]=useState("");
    const [mail,setMail]=useState("");
    const [pwd,setPwd]=useState("");
    const [cpwd,setCpwd] = useState("");
    const [error,setError] = useState("");
    const Login=()=>{
        if(name===""||mail===""||pwd===""||cpwd===""){
            setError("please fill all field**");
            return;
        }
        setError("");
        if (pwd !== cpwd) {
            setError("Passwords should be the same");
            return;
        }
        setError("sucessfull" );   
    }
    return (
        
        <div>
        <header className="navbar">
        <div className="logo">JVK Hospital</div>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/doctorlogin">Doctors login</Link></li>
            <li><Link to="/adminlogin">Admin login</Link></li>

          </ul>
        </nav>
      </header>


<div class="Login">
    <form >
  <div>
<h1>LOGIN</h1>
 <div class="box">
    <label>USER NAME</label>
     <input type="text" id="user" name="username" value={name}  onChange={(e) => setName(e.target.value)} /> 
 </div>   
 <div class="box">
 <label>E MAIL</label>
<input type="email" id="email" name="email"  value={mail} placeholder="Email"  onChange={(e) => setMail(e.target.value)}  />
 </div>
<div class="box">
<label>PASSWORD</label>

<input type="password" id="pwd" name="password" value={pwd} placeholder="Password" onChange={(e) => setPwd(e.target.value)} />
 </div>
<div class="box">
<label>CONFIRM PASSWORD</label>
<input type="password" id="cpwd" name="cpassword" value={cpwd}placeholder="Password" onChange={(e) => setCpwd(e.target.value)} />
 </div>
 <center>       
     <p id="show">{error}</p>
     <button type="button" class="log" onClick={Login} id="sub">Login</button>

</center>
</div>
</form>
</div>
</div>
    )


}

export default Login;