import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FaChevronDown } from "react-icons/fa";
import { FaChevronUp } from "react-icons/fa";
import { incrementQty, discrementQty } from '../redux/slice/cartSlice';

function Cart() {
  const { cart } = useSelector((state) => state.carts)
  const dispatch = useDispatch()

  return (
    <div className='cartBody'>
      <div className='criteria'>
        <li>Product</li>
        <li>Price</li>
        <li>Quantity</li>
        <li>Subtotal</li>
      </div>
      <div>
        {
          cart.map((item) => (
            <div key={item.id} className='cartCard'>
              <div className='cartProduct'>
                <img src={item.thumbnail} alt="" />
                <h1>{item.title}</h1>
              </div>
              <h2 className='cartPrice'>${item.price}</h2>
              <div className='box'>
                <p>{item.quantity}</p>
                <div className='quantityIcons'>
                  <FaChevronUp onClick={() => dispatch(incrementQty(item.id))} />
                  <FaChevronDown onClick={() => dispatch(discrementQty(item.id))} />
                </div>
              </div>
              <h2>{(item.price * item.quantity).toFixed(1)}</h2>
            </div>
          ))
        }
      </div>
      <div className='cartBtns'>
        <button>Return To Shop</button>
        <button>Update Cart</button>
      </div>
      <div className='cartTotal'>
        <div className='cartCoupon'>
          <input type="text" placeholder='Coupon Code' />
          <button>Apply Coupon</button>
        </div>
        <div className='total'>
          <h1>Cart  Total</h1>
          <div className='totalSubtotal'>
            <p>Subtotal:</p>
            <p>$1150</p>
          </div>
          <div className='totalLine'></div>
          <div className='totalShipping'>
            <p>Shipping:</p>
            <p>Free</p>
          </div>
          <div className='totalLine'></div>
          <div className='totalTotal'>
            <p>Total:</p>
            <p>$1150</p>
          </div>
          <button>Process to checkout</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
