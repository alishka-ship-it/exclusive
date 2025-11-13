import React from 'react'
import gucci from "../assets/image/gucci.png"
import star from "../assets/svg/star.svg"
import { Link } from 'react-router-dom'
import { CiHeart } from "react-icons/ci";
import free from "../assets/svg/free.svg"
import retur from "../assets/svg/return.svg"

function Info() {
    return (
        <div className='info'>
            <div className='infoImg'>
                <div className='imgSmall'>
                    <div className='imgBack'>
                        <img className='imgS' src={gucci} alt="" />
                    </div>
                    <div className='imgBack'>
                        <img className='imgS' src={gucci} alt="" />
                    </div>
                    <div className='imgBack'>
                        <img className='imgS' src={gucci} alt="" />
                    </div>
                    <div className='imgBack'>
                        <img className='imgS' src={gucci} alt="" />
                    </div>
                </div>
                <div className='imgBackL'>
                    <img className='imgL' src={gucci} alt="" />
                </div>
            </div>
            <div className='infoTxt'>
                <h1>Havic HV G-92 Gamepad</h1>
                <div className='rate'>
                    {
                        [1, 2, 3, 4, 5].map((item) => (
                            <img src={star} key={item} alt="" />
                        ))
                    }
                </div>
                <h2>$192.00</h2>
                <p>PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.</p>
                <div className='infoLine'></div>
                <h3>Colours: <button className='pink'></button> <button className='blue'></button></h3>
                <h4>Size: <button className='xs'>XS</button> <button className='s'>S</button> <button className='m'>M</button> <button className='l'>L</button> <button className='xl'>XL</button></h4>
                <div className='buy'>
                    <h5><button className='minus'>-</button><p>1</p><button className='plus'>+</button></h5>
                    <button className='buyBtn'>Buy Now</button>
                    <button className='wish'><CiHeart /></button>
                </div>
                <div className='delivery'>
                    <div className='free'>
                        <img src={free} alt="" />
                        <div>
                            <h1>Free Delivery</h1>
                            <p>Enter your postal code for Delivery Availability</p>
                        </div>
                    </div>
                    <div className='return'>
                        <img src={retur} alt="" />
                        <div>
                            <h1>Return Delivery</h1>
                            <p>Free 30 Days Delivery Returns. Details</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Info
