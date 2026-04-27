import React, { useRef, useState } from 'react'
import "./login.scss"

function Register() {
    // const [email, setEmail] = useState()
    // const [password, setPassword] = useState()

    // const emailRef = useRef()
    // const passwordRef = useRef()

    // const handleStart = ()=>{
    //     setEmail(emailRef.current.value)
    //     console.log(email)
    // }
    // const handleFinish = ()=>{
    //     setEmail(passwordRef.current.value)
    //     console.log(password)
    // }

  return (
    <div className="login">
        <div className="top">
            <div className="wrapper">
                <img className='logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" alt="" />
                {/* <button className="loginBtn">sign in</button> */}
            </div>
        </div>

        <div className="container">
            <h1>Sign In</h1>
            
            <form className="input">
                <input type="email" placeholder='email ...' />
                <input type="password" placeholder='password ...' />
                <button className='loginBtn' >sign in</button>
                <span>new to netflix!? <b>sign up new</b></span>
                <small>this page is protected by Google reCAPTCHA to ensure youa re not a bot <b>learn more</b></small>
            </form>

        </div>
    </div>
)
}

export default Register