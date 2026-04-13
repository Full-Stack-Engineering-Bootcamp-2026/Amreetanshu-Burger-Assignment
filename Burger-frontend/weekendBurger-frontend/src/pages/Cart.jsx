
import { useSelector, useDispatch } from "react-redux";
import {
    removeFromCart,
    increaseQty,
    decreaseQty
} from "../slices/cartSlice";
import { useNavigate } from "react-router-dom";
import productImages from "../utils/productImages";

export default function Cart() {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">

            {/* TITLE */}
            <h1 className="text-3xl font-bold mb-6 text-center">
                🛒 Your Cart
            </h1>

            {/* MAIN CONTAINER */}
            <div className="max-w-4xl mx-auto">

                {cart.length === 0 ? (
                    <p className="text-center text-gray-400">
                        Your cart is empty
                    </p>
                ) : (
                    <>
                        {/* ITEMS */}
                        <div className="space-y-4">

                            {cart.map(item => {
                                const image =
                                    productImages[item.name?.trim()] ;

                                return (
                                    <div
                                        key={item.id}
                                        className="bg-gray-900 p-4 rounded-lg flex justify-between items-center"
                                    >
                                        {/* LEFT */}
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={image}
                                                alt={item.name}
                                                className="w-20 h-20 object-cover rounded"
                                            />

                                            <div>
                                                <h2 className="font-semibold text-lg">
                                                    {item.name}
                                                </h2>
                                                <p className="text-gray-400">
                                                    ₹{item.price}
                                                </p>
                                            </div>
                                        </div>

                                        {/* RIGHT */}
                                        <div className="flex items-center gap-3">

                                            <button
                                                onClick={() => dispatch(decreaseQty(item.id))}
                                                className="bg-gray-700 px-2 rounded"
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() => dispatch(increaseQty(item.id))}
                                                className="bg-gray-700 px-2 rounded"
                                            >
                                                +
                                            </button>

                                            <button
                                                onClick={() => dispatch(removeFromCart(item.id))}
                                                className="bg-red-500 px-3 py-1 rounded"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* TOTAL SECTION */}
                        <div className="mt-8 bg-gray-900 p-6 rounded-lg flex justify-between items-center">
                            <h2 className="text-xl font-bold">
                                Total: ₹{total}
                            </h2>

                            <button
                                onClick={() => navigate("/checkout")}
                                className="bg-green-500 text-black px-6 py-2 rounded font-semibold"
                            >
                                Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}				