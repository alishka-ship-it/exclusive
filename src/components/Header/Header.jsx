import React from 'react'
import "./Header.scss"
import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";

function Header() {
  return (
    <>
      <div className='black-header'>
        <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
        <Link>ShopNow</Link>
      </div>
      <div className='header'>
        <h1 className='logo'><Link to={""}>Exclusive</Link></h1>
        <div className='menu'>
          <li><Link to={"/"}>Home</Link></li>
          <li><Link to={"/contact"}>Contact</Link></li>
          <li><Link to={"/about"}>About</Link></li>
          <li><Link to={"/signup"}>Sign Up</Link></li>
        </div>
        <div className='header-right'>
          <input type="text" placeholder='What are you looking for?' />
          <CiSearch className='lupa' />
          <Link to={"/wishes"}>
            <CiHeart className='heart' />
          </Link>
          <Link to={"/cart"}>
            <CiShoppingCart className='cart' />
          </Link>
        </div>
      </div>
      <div className='line'></div>
    </>
  )
}

export default Header
