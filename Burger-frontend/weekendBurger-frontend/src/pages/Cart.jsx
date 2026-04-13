import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { increaseQty, decreaseQty, removeFromCart } from "../slices/cartSlice";

export default function Cart() {
    const cart = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="p-6 bg-yellow-200">
            <h1 className="text-2xl font-bold mb-4">Cart 🛒</h1>

            <div className="grid grid-cols-2 gap-4">
                {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center border-b py-3">
                        <div>
                            <h2>{item.name}</h2>
                            <p>{item.price}</p>
                        </div>

                        <div className="flex items-center gap-2">
                            <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                        </div>

                        <button onClick={() => dispatch(removeFromCart(item.id))}>x</button>
                    </div>
                ))}

                <div className="mt-4 text-center">
                    <h2>Total: {total}</h2>
                </div>

                <button onClick={() => navigate("/checkout")}>
                    Checkout 📦
                </button>
            </div>
        </div>
    );
}