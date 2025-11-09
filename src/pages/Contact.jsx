import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { GoPlusCircle } from "react-icons/go";
import { increment, decrement } from '../redux/slice/countSlice';
import { FiMinusCircle } from "react-icons/fi";

function Contact() {
    const { timer } = useSelector((state) => state.counter)
    const dispatch = useDispatch()
    return (
        <div>
            Contact
            <h2>{timer}</h2>
            <button onClick={() => dispatch(increment())}><GoPlusCircle /></button>
            <button onClick={() => dispatch(decrement())}><FiMinusCircle /></button>
        </div>
    )
}

export default Contact
