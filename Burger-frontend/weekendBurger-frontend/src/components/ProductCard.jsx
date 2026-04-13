
import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import productImages from "../utils/productImages";

export default function ProductCard({ product }) {
    const dispatch = useDispatch();

    const image = productImages[product.name?.trim()];

    return (
        <div className="bg-gray-900 text-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition">

            
            <img
                src={image}
                alt={product.name}
                className="w-full h-40 object-cover"
            />

            
            <div className="p-4 space-y-2">

                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-lg">{product.name}</h2>

                    
                    <span
                        className={`text-xs px-2 py-1 rounded ${product.type === "VEG"
                                ? "bg-green-500"
                                : "bg-red-500"
                            }`}
                    >
                        {product.type}
                    </span>
                </div>

                <p className="text-gray-300">₹{product.price}</p>

                <button
                    onClick={() => dispatch(addToCart(product))}
                    className="w-full bg-yellow-500 text-black py-2 rounded hover:bg-yellow-400"
                >
                    Add to Cart
                </button>

            </div>
        </div>
    );
}						