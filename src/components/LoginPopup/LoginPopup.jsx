import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'


const LoginPopup = ({ setShowLogin }) => {

    const [currStatus, setcurrStatus] = useState("Login")
    return (
        <div className='login-popup'>
            <form className='login-popup-container'>
                <div className='title'>
                    <h2>{currStatus==="Sign Up" ? "Sign Up" : "Login"}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>
                <div className='login-popup-input'>
                    {
                        currStatus === "Sign Up" ? <input type="text" placeholder='Your Name' required/> : <></>
                    }
                    <input type="email" placeholder='Your Email' required/>
                    <input type="password" placeholder='Password' required/>
                    <button>{currStatus==="Sign Up" ? "Create Account" : "Login"}</button>
                </div>
                <div className='login-popup-condition'>
                    <input type="checkbox" required/>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
                {
                    currStatus === "Sign Up"?
                <p>Allready have an account  <span onClick={()=>setcurrStatus("Login")}> Login here</span></p>:
                <p>Create a new account?  <span onClick={()=>setcurrStatus("Sign Up")}> Click here</span></p>
                }
            </form>
        </div>
    )
}

export default LoginPopup 