import React from 'react'
import Card from '../components/Card/Card'
import WishCard from '../components/WishCard/WishCard'
import { useSelector } from 'react-redux'

function Wishes() {
    const { list } = useSelector((state) => state.wishlist)
    console.log(list);
    
    return (
        <div>
            <WishCard  data={list}/>
        </div>
    )
}

export default Wishes
