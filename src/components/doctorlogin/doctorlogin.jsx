import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import './doctorlogin.css';

const DoctorLogin = () => {
    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [pwd, setPwd] = useState("");
    const [cpwd, setCpwd] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate(); // Initialize useNavigate

    const handleLogin = () => {
        if (name === "" || mail === "" || pwd === "" || cpwd === "") {
            setError("Please fill in all fields**");
            return;
        }
        setError("");

        if (pwd !== cpwd) {
            setError("Passwords do not match!");
            return;
        }

        setError("Login Successful ✅");  
        
        // Redirect to home page after successful login
        setTimeout(() => {
            navigate("/doctorhome/dhome"); 
        }, 1000); // Delay to show success message before redirecting
    };

    return (
        <div>
            <div className="Login">
                <form>
                    <h1>LOGIN</h1>
                    <div className="box">
                        <label>USER NAME</label>
                        <input type="text" id="user" name="username" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="box">
                        <label>E-MAIL</label>
                        <input type="email" id="email" name="email" value={mail} placeholder="Email" onChange={(e) => setMail(e.target.value)} />
                    </div>
                    <div className="box">
                        <label>PASSWORD</label>
                        <input type="password" id="pwd" name="password" value={pwd} placeholder="Password" onChange={(e) => setPwd(e.target.value)} />
                    </div>
                    <div className="box">
                        <label>CONFIRM PASSWORD</label>
                        <input type="password" id="cpwd" name="cpassword" value={cpwd} placeholder="Confirm Password" onChange={(e) => setCpwd(e.target.value)} />
                    </div>
                    <center>
                        <p id="show" style={{ color: error.includes("Successful") ? "green" : "red" }}>{error}</p>
                        <button type="button" className="log" onClick={handleLogin} id="sub">Login</button>
                    </center>
                </form>
            </div>
        </div>
    );
};

export default DoctorLogin;
