import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
};

const saveCart = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart));
};

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: loadCart(),
    },
    reducers: {
        addToCart: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload.id);
            if (item) {
                item.quantity++;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
            saveCart(state.items);
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter((i) => i.id !== action.payload);
            saveCart(state.items);
        },

        increaseQty: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload);

            if(item) item.quantity++;
            saveCart(state.items);
        },

        decreaseQty: (state, action) => {
            const item = state.items.find((i) => i.id === action.payload);  
            if(item && item.quantity > 1) {
                item.quantity--;
            }
            saveCart(state.items);
        },
    },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty } = cartSlice.actions;

export default cartSlice.reducer;