import { createSlice } from "@reduxjs/toolkit";


const countSlice = createSlice({
    name: "counter",
    initialState: {
        timer: 0
    },
    
    reducers: {
        increment: (state) => {
            state.timer += 1
        },
        decrement: (state) => {
            state.timer -= 1
        }
    }
})

export const {increment, decrement} = countSlice.actions;
export default countSlice.reducer
