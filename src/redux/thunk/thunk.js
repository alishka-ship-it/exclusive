import { apiClient } from "../../axios/apiClient";
import { createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";

export const getProduct = createAsyncThunk(
    "product/fetch",
    async (category, { isRejectedWithValue }) => {
        try {
            const res = await apiClient.get(`/products/category/${category}`)
            return res.data.products
        } catch (error) {
            return isRejectedWithValue(error.message || "error not found")

        }
    }
)
