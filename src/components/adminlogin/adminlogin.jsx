import React, { useState } from "react";
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './adminlogin.css';

const Login = () => {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [pwd, setPwd] = useState("");
  const [cpwd, setCpwd] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate(); // Initialize the navigate function

  const Login = () => {
    if (name === "" || mail === "" || pwd === "" || cpwd === "") {
      setError("Please fill all fields**");
      return;
    }
    setError("");

    if (pwd !== cpwd) {
      setError("Passwords should be the same");
      return;
    }

    // If the login is successful
    setError("Login successful!");

    // Redirect to Admin Home Page
    navigate('/adminhome/adminhome'); // Redirect to /admin-home page
  };

  return (
    <div>
      <div>
        <ul></ul>
      </div>
      <div className="Login">
        <form>
          <div>
            <h1>LOGIN</h1>
            <div className="box">
              <label>USER NAME</label>
              <input
                type="text"
                id="user"
                name="username"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="box">
              <label>E MAIL</label>
              <input
                type="email"
                id="email"
                name="email"
                value={mail}
                placeholder="Email"
                onChange={(e) => setMail(e.target.value)}
              />
            </div>
            <div className="box">
              <label>PASSWORD</label>
              <input
                type="password"
                id="pwd"
                name="password"
                value={pwd}
                placeholder="Password"
                onChange={(e) => setPwd(e.target.value)}
              />
            </div>
            <div className="box">
              <label>CONFIRM PASSWORD</label>
              <input
                type="password"
                id="cpwd"
                name="cpassword"
                value={cpwd}
                placeholder="Confirm Password"
                onChange={(e) => setCpwd(e.target.value)}
              />
            </div>
            <center>
              <p id="show">{error}</p>
              <button type="button" className="log" onClick={Login} id="sub">
                Login
              </button>
            </center>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
