import React from 'react'
import './loginPopup.css'
import { useState } from 'react'
import { assets } from '../../assets/frontend_assets/assets'
const Loginpopup = ({setshowLogin}) => {
    const [currState,setcurrState]=useState("Login")
  return (
    <div className='Login_popup'>
      <form className='login-popup-container'>
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=>setshowLogin(false)}src={assets.cross_icon} alt="" />

        </div>
        <div className='login-popup-inputs'>
            {currState==="Login"?<> </>:<input type="text" placeholder='Enter your name'required />}
            
            <input type="email" placeholder='Enter your email'required />
            <input type="password" placeholder='Enter your password'required />
        </div>
       
       <button>{currState==="Sign up"?"Create Account":"Login"}</button>
       <div className='login-popup-condition'>
        <input type="checkbox" required />
        <p>By Continuing, I agree to the terms of use and Privacy policy</p>
       </div>
       {currState==="Login"? <p>Create a new account?<span onClick={()=>setcurrState("Sign up")}>Click Here</span></p>:<p>Already have a account<span onClick={()=>setcurrState("Login")}>Login here</span></p>}
      
       
      </form>
    </div>
  )
}

export default Loginpopup
