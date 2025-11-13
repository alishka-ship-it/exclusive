import React from 'react'
import "./WishCard.scss"
import gucci from "../../assets/image/gucci.png"
import { IoCartOutline } from "react-icons/io5";
import { CiTrash } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";
import { deleteWish } from '../../redux/slice/wishSlice';
import { useDispatch } from 'react-redux';

function newPrice(price, discount) {
    return price - (price * discount / 100)
}

function WishCard({ data }) {
    const dispatch = useDispatch()
    return (
        <>
            <div className='wishes'>
                <div className='bag'>
                    <p>Wishlist (4)</p>
                    <button>Move All To Bag</button>
                </div>
                <div className='cardwishes'>
                    {
                        data.map((item) => (
                            <div>
                                <div key={item.id} className='wishcard'>
                                    <div className='wishImg'>
                                        <img src={item.thumbnail} alt="" />
                                        <div className='discount'>-{item.discountPercentage}%</div>
                                        <div className='icons'><CiTrash onClick={() => dispatch(deleteWish(item.id))} /></div>
                                        <button className='addBtn'>
                                            <IoCartOutline />
                                            Add To Cart
                                        </button>
                                    </div>
                                    <div className='wishContent'>
                                        <h1>Gucci duffle bag</h1>
                                        <div className='prices'>
                                            <h2 className='newPrice'>{newPrice(item.price, item.discountPercentage).toFixed(2)}$</h2>
                                            <h3 className='oldPrice'>{item.price}$</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className='seeall'>
                    <div className='orange'>
                        <div></div>
                        <p>Just For You</p>
                    </div>
                    <button className='allBtn'>See All</button>
                </div>
                <div className='wishcard'>
                    <div className='wishImg'>
                        <img src={gucci} alt="" />
                        <div className='discount'>10%</div>
                        <div className='icons'><IoEyeOutline className='eye' /></div>
                        <button className='addBtn'>
                            <IoCartOutline />
                            Add To Cart
                        </button>
                    </div>
                    <div className='wishContent'>
                        <h1>Gucci duffle bag</h1>
                        <div className='prices'>
                            <h2 className='newPrice'>960$</h2>
                            <h3 className='oldPrice'>1200$</h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default WishCard
