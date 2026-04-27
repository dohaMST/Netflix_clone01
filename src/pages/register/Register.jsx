import React, { useRef, useState } from 'react'
import "./register.scss"

function Register() {
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()

    const emailRef = useRef()
    const passwordRef = useRef()

    const handleStart = ()=>{
        setEmail(emailRef.current.value)
        console.log(email)
    }
    const handleFinish = ()=>{
        setEmail(passwordRef.current.value)
        console.log(password)
    }

  return (
    <div className="register">
        <div className="top">
            <div className="wrapper">
                <img className='logo' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/2560px-Netflix_2015_logo.svg.png" alt="" />
                <button className="loginBtn">sign in</button>
            </div>
        </div>

        <div className="container">
            <h1>Unlimited movies, Tv shows, and more ...</h1>
            <h2>watch anywhere, cancel anytime</h2>
            <p>Ready to watch? Enter your email to create or restart your membership</p>
            {!email ? (

                <div className="input">
                    <input type="email" ref={emailRef} placeholder='email ...'/>
                    <button className='registerBtn' onClick={handleStart}>get   started</button>
                </div>
            ):(
                <form className="input">
                    <input type="password" ref={passwordRef}placeholder='password ...' />
                    <button className='registerBtn' onClick={handleFinish}>start</button>
                </form>

            ) }
        </div>
    </div>
)
}

export default Register