import React from 'react'
import shopping from "../assets/image/shopping.png"
import { Link } from 'react-router-dom'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'


function Signin() {
    return (
        <div className='signinBody'>
            <img src={shopping} className='shop' alt="" />
            <div className='signinInput'>
                <div className='signinTxt'>
                    <h1>Log in to Exclusive</h1>
                    <h2>Enter your details below</h2>
                </div>
                <input type="text" placeholder='Email or Phone Number' />
                <input type="text" placeholder='Password' />
                <div className='signinBtn'>
                    <button>Log in</button>
                    <Link>Forget Password</Link>
                </div>
            </div>
        </div>
    )
}

export default Signin
