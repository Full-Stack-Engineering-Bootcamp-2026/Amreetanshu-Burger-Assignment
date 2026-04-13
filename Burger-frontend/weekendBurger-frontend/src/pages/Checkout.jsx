import { useSelector } from "react-redux";  
import { useState } from "react";
import { checkApi } from "../services/orderService";    

export default function Checkout() {
    const cart = useSelector((state) => state.cart.items);
    const [form,setForm] = useState({
        name: '',
        address: '',
    });

    const[bill,setBill] = useState(null);
    
    const handleSubmit = async () => {

        if(!form.name||!form.email){
            alert("Enter Details");
            return;
        }

        if(cart.length === 0){
            alert("cart is empty");
            return;
        }
        
        const items = cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
        }));

        const res = await checkApi({
            ...form,
            items,
        });

        setBill(res);
    };

    return(
        <div className="p-4 text-center">
            <h1 className="text-xl font-bold mb-4">Order Now </h1>  

            <input
                className="border p-2 m-1"
                placeholder="Name"
                onChange={(e)=>setForm({...form,name: e.target.value})}
            />


            <input
                className="border p-2 m-1"
                placeholder="Email"
                onChange={(e)=>setForm({...form,email: e.target.value})}
            />

            <button className="bg-black text-white px-4 mt-2" onClick={handleSubmit}>Checkout </button>

            {bill && (
                <div className="mt-4 bg-yellow-200 p-4">
                    <h2>Bill</h2>
                    <p>Actual: {bill.actualAmount}</p>
                    <p>Final: {bill.optimizedAmount}</p>

                    <div>
                        <strong>Combos</strong>
                        {bill.appliedCombos.map((combo,index) => (
                        <p key ={index}>{combo}</p>     
                        ))}
                    </div>
                </div>
            )}          
                    </div>
    );
}

            