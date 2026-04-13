import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
    "products/fetch",
    
    async ({type,category,search}={}) => {
        let params ={};

        if(type) params.type =type;
        if(category) params.category =category;
        if(search) params.search =search;

        console.log(search);
        const res = await axios.get("http://localhost:5000/api/products",{ params });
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




