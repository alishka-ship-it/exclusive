import React from 'react'
import "./Header.scss"
import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';

function Header() {
  const { t, i18n } = useTranslation()
  const { list } = useSelector((state) => state.wishlist)

  function change(event) {
    let lng = event.target.value;

    i18n.changeLanguage(lng)

  }

  return (
    <>
      <div className='black-header'>
        <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
        <Link>ShopNow</Link>
        <select onChange={change} className='language'>
          <option value="kg">Kyrgyz</option>
          <option value="ru">Russian</option>
          <option value="eng">English</option>
        </select>
      </div>
      <div className='header'>
        <h1 className='logo'><Link to={"/"}>Exclusive</Link></h1>
        <div className='menu'>
          <li><Link to={"/"}>{t("home")}</Link></li>
          <li><Link to={"/contact"}>{t("contact")}</Link></li>
          <li><Link to={"/about"}>{t("about")}</Link></li>
          <li><Link to={"/signup"}>{t("signup")}</Link></li>
        </div>
        <div className='header-right'>
          <input type="text" placeholder='What are you looking for?' />
          <CiSearch className='lupa' />
          <div className='wish-count'>
            <Link to={"/wishes"}>
              <CiHeart className='heart' />
              <div className='count'>{list.length}</div>
            </Link>
          </div>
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
