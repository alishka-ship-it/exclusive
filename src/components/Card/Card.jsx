import React from 'react'
import joystick from "../../assets/image/joystick.png"
import "./card.scss"
import star from "../../assets/svg/star.svg"
import { CiHeart } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";

function Card() {
  return (
    <div className='card'>
      <div className='cardImg'>
        <img src={joystick} alt="" />
        <div className='discount'>40%</div>
        <div className='icons'><CiHeart className='heart'/> <IoEyeOutline  className='eye'/></div>
        <button className='cardBtn'>Add To Cart</button>
      </div>
      <div className='cardTxt'>
        <h1>HAVIT HV-G92 Gamepad</h1>
        <div className='prices'>
            <p className='newPrice'>120$</p>
            <p className='oldPrice'>160$</p>
        </div>
        <div className='rate'>
            {
                [1,2,3,4,5].map((item) => (
                    <img src={star} key={item} alt="" />
                ))
            }
        </div>
      </div>
    </div>
  )
}

export default Card
