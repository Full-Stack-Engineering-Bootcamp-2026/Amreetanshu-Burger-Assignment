import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
    "products/fetch",
    async (query = "") => {
        const res = await axios.get(`http://localhost:5000/api/products${query}`);
        return res.data;
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: { items:[]},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.items = action.payload;
        });
    },
});

export default productSlice.reducer;




