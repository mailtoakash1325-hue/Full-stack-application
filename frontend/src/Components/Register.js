import React, { useState } from 'react'
import axios from "axios"
import {useNavigate} from 'react-router-dom'
import "./Register.css";
const Register = () => {
  const[firstname,setFirstname]=useState("")
  const[lastname,setLastname]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[confirmpass,setConfirmpass]=useState("")
  const[regno,setRegno]=useState("")
  const[phoneno,setPhoneno]=useState("")
  const[address,setAddress]=useState("")
  const[Message,setMessage]=useState("")
  const api=process.env.REACT_APP_URL
  console.log(api)
  const navigate = useNavigate();
const handleSubmit=(e)=>{
e.preventDefault();
const data={firstname,lastname,email,password,confirmpass,regno,phoneno,address}
console.log(data)
axios.post(`${api}data/`,data)
.then((response)=>{
setMessage(response.data.Message)
})
.catch((error)=>{
setMessage(error.message)
})
} 
const handleLogin=()=>{
  navigate('/log')
}

  return (
    <div>
      <center>
        <h1>welcome to Register page</h1>
        <form onSubmit={handleSubmit}>
            <label htmlFor='firstname'>firstname:</label>
            <input type='text'placeholder='enter your firstname'id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)}required></input>
            <br></br>
            <label htmlFor='lastname'>lastname:</label>
            <input type='text' placeholder='enter your lastname'id='lastname' value={lastname} onChange={(e)=>setLastname(e.target.value)}required></input>
            <br></br>
            <label htmlFor='email'>email:</label>
            <input type='text' placeholder='enter email'id='email' value={email} onChange={(e)=>setEmail(e.target.value)}required></input>
            <br></br>
            <label htmlFor='password'>password:</label>
            <input  type='text' placeholder='enter password'id='password' value={password} onChange={(e)=>setPassword(e.target.value)}required></input>
            <br></br>
            <label htmlFor='confirmpass'>confirmpass:</label>
            <input type='text' placeholder='enter confirmpass'id='confirmpass' value={confirmpass} onChange={(e)=>setConfirmpass(e.target.value)}required></input>
            <br></br>
            <label htmlFor='regno'>regno:</label>
            <input type='text' placeholder='regno'id='regno' value={regno} onChange={(e)=>setRegno(e.target.value)}required></input>
            <br></br>
            <label htmlFor='phoneno'>phoneno</label>
            <input type='text' placeholder='enter phoneno'id='phoneno' value={phoneno} onChange={(e)=>setPhoneno(e.target.value)}required></input>
            <br></br>
            <label htmlFor='address'>address:</label>
            <input type='text' placeholder='enter address'id='address' value={address} onChange={(e)=>setAddress(e.target.value)}required></input>
            <br></br>
            <button>Register</button>
            {Message && <p>{Message}</p>}

        </form>
        <button onClick={handleLogin}>Login</button>
        </center>
    </div>
  )
}

export default Register