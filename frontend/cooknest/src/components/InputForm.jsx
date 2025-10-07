import React, { useState } from 'react'
import axios from 'axios'
import './InputForm.css';
 import { useNavigate } from 'react-router-dom';

export default function InputForm({setIsOpen}) {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    const [isSignUp,setIsSignUp]=useState(false)
    const [error,setError] =useState("")
    const navigate = useNavigate()
    

    const handleOnSubmit=async(e)=>{
        e.preventDefault()
        let endpoint=(isSignUp) ? "signUp" : "login"
        await axios.post(`http://localhost:5000/${endpoint}`,{email,password})
        .then((res)=>{
            localStorage.setItem("token",res.data.token)
            localStorage.setItem("user",JSON.stringify(res.data.user))
            
            setIsOpen()
        })
        .catch(data=>setError(data.response?.data?.error))
    }

     const handleBack = () => {
    setIsOpen();    
    navigate("/");     
  }

  return (
  <>
    <form className='login-form' onSubmit={handleOnSubmit}>
        <div className="login-card">
        
            <label>Email</label>
            <input type="email" className='form-input'  onChange={(e)=>setEmail(e.target.value)} required></input>
        </div>
         <div className="form-control">
            <label>Password</label>
            <input type="password" className='form-input' onChange={(e)=>setPassword(e.target.value)} required></input>
        </div>
        <button type='submit' className='btn-submit'>{(isSignUp)?"Sign Up":"Login"}</button><br></br>
       { (error!="") && <h6  className='error-text'>{error}</h6>}
        <p className ="toggle-text" onClick={()=>setIsSignUp(pre=>!pre)}>{(isSignUp) ? "Already Have An Account": "Create New Account"}</p>
        <button
          type="button"
          className='back-btn'
          onClick={handleBack}
        >
          ← Back
        </button>
    </form>
    
   </>
  )
    }
