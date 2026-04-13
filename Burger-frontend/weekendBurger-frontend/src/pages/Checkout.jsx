			
import { useSelector } from "react-redux";
import { useState } from "react";
import { checkApi } from "../services/orderService";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
    const cart = useSelector((state) => state.cart.items);
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [result, setResult] = useState(null);

    const handleCheckout = async () => {

        
        if (!name || !email) {
            alert("Enter Details");
            return;
        }

        if (cart.length === 0) {
            alert("Cart is empty");
            return;
        }

        const items = cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
        }));

        try {
            const res = await checkApi({
                name,
                email,
                items, 
            });

            setResult(res);

        } catch (err) {
            console.log(err);
            alert("Checkout failed");
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">

            <h1 className="text-3xl font-bold mb-6 text-center">
                Checkout
            </h1>

            <div className="max-w-3xl mx-auto space-y-6">

                
                <div className="bg-gray-900 p-4 rounded">
                    <input
                        type="text"
                        placeholder="Enter Name"
                        className="w-full p-2 mb-3 rounded text-black"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        className="w-full p-2 rounded text-black"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                
                <div className="bg-gray-900 p-4 rounded">
                    <h2 className="text-xl mb-3">Order Summary</h2>

                    {cart.length > 0 ? (
                        cart.map((item) => (
                            <div key={item.id} className="flex justify-between">
                                <span>{item.name} x {item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-400">Cart is empty</p>
                    )}
                </div>

                
                <button
                    onClick={handleCheckout}
                    className="w-full bg-green-500 text-black py-2 rounded font-bold"
                >
                    Optimize & Checkout
                </button>

                
                {result && (
                    <div className="bg-gray-900 p-4 rounded space-y-3">

                        <h2 className="text-xl font-bold">Bill Summary</h2>

                        <p>Actual Amount: ₹{result.actualAmount}</p>

                        <p className="text-green-400">
                            Optimized Amount: ₹{result.optimizedAmount}
                        </p>

                        <p className="text-yellow-400">
                            You Saved: ₹{result.actualAmount - result.optimizedAmount}
                        </p>

                        
                        <div>
                            <h3 className="mt-2 font-semibold">Applied Combos:</h3>

                            {result.appliedCombos?.length > 0 ? (
                                result.appliedCombos.map((combo, index) => (
                                    <p key ={index}>{combo}</p> 
                                ))
                            ) : (
                                <p>No combos applied</p>
                            )}
                        </div>

                        
                        <button
                            onClick={() => navigate("/orders")}
                            className="w-full bg-blue-500 py-2 rounded mt-3"
                        >
                            Pay
                        </button>

                    </div>
                )}
            </div>
        </div>
    );
}