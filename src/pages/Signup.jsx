import React, { useState } from 'react'
import shopping from "../assets/image/shopping.png"
import { Link } from 'react-router-dom'
import { auth } from '../firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { toast } from 'react-toastify'

function Signup() {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
    async function createUser() {
        try {
            const res = await createUserWithEmailAndPassword(auth, login, password)
            
            if(res) {
                toast.success("User Was Created")
            }
            
            console.log(res);
        } catch (error) {
            console.log(error);
            toast.error(error.message)
        }
    }
    return (
        <div className='signupBody'>
            <img src={shopping} className='shop' alt="" />
            <div className='signupInput'>
                <div className='signupTxt'>
                    <h1>Create an account</h1>
                    <h2>Enter your details below</h2>
                </div>
                <input type="text" placeholder='Name' />
                <input onChange={(e) => setLogin(e.target.value)} value={login} type="email" placeholder='Email or Phone Number' />
                <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" placeholder='Password' />
                <div className='signupBtn'>
                    <button className='create' onClick={createUser}>Create Account</button>
                    <button className='google'>Sign up with Google</button>
                    <p>Already have account? <Link to={"/signin"}>Sign in</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Signup
