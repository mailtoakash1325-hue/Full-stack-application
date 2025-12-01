import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";
const Login = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [Message,setMessage]=useState("")
  const api=process.env.REACT_APP_URL
  console.log(api)
  const navigate=useNavigate();
  const handleSubmit=(e)=>{
  e.preventDefault();
  const login={
    email,password
  }
  console.log(login)
  axios.post(`${api}login/`,login)
  .then((response)=>{
    const msg=response.data.Message
    if(msg==="login successful"){
      navigate('/home',{state:{email}})
    }else{
    setMessage(response.data.Message)
    }
  })
  .catch((error)=>{
    setMessage(error.message)
  })
  }
  return (
    <>
    <center>
      <h1 className="title">Welcome to the Login Page</h1>
      <div className="login-container">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)} required
            />
          </div>

          <div className="form-row">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}required
            />
          </div>

          <button type="submit" className="btn-login">
            LOGIN
          </button>
          {Message && <p className="Message">{Message}</p>}
        </form>
      </div>
      </center>
    </>
  );
};

export default Login;
