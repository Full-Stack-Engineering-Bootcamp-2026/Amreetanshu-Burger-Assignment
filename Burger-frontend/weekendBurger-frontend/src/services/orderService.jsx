import axios from "axios";

export const checkApi = async (orderData) => {
    const res = await axios.post(`http://localhost:5000/api/orders/check`, orderData);
    return res.data;
};

export const getOrdersApi = async()=>{
    const res =await axios.get("http://localhost:5000/api/orders");
    return res.data;
};