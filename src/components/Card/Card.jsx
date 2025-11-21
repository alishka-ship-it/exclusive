import React from 'react'
import joystick from "../../assets/image/joystick.png"
import "./Card.scss"
import star from "../../assets/svg/star.svg"
import { FaHeart } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { addWish, deleteWish } from '../../redux/slice/wishSlice';
import { addCart } from '../../redux/slice/cartSlice';

function Card({ data }) {
  const { list } = useSelector((state) => state.wishlist)

  function newPrice(price, discount) {
    return price - (price * discount / 100)
  }

  const dispatch = useDispatch()

  const isLiked = list.some((x) => x.id == data.id)

  return (
    <div className='card'>
      <div className='cardImg'>
        <img src={data.thumbnail} alt="" />
        <div className='discount'>-{data.discountPercentage}%</div>
        <div className='icons'>
          {
            isLiked ? <FaHeart onClick={() => dispatch(deleteWish(data.id))} className='heart-red' /> : <FaHeart onClick={() => dispatch(addWish(data))} className='heart' />
          }
          <IoEyeOutline className='eye' /></div>
        <button onClick={() => dispatch(addCart(data))} className='cardBtn'>Add To Cart</button>
      </div>
      <div className='cardTxt'>
        <h1>{data.title}</h1>
        <div className='prices'>
          <p className='newPrice'>{newPrice(data.price, data.discountPercentage).toFixed(2)}$</p>
          <p className='oldPrice'>{data.price}$</p>
        </div>
        <div className='rate'>
          {
            [1, 2, 3, 4, 5].map((item) => (
              <img src={star} key={item} alt="" />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Card
