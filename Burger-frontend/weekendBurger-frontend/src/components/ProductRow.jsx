import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";

export default function ProductRow({ product }) {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        console.log("Button clicked, adding product:", product);
        dispatch(addToCart(product));
    };

    return (
        <div className="flex justify-between border-b p-3 bg-red-500">
            <div>
                <h2 className="font-bold">{product.name}</h2>
                <p >{product.price}</p>
            </div>
            <button
                className="bg-black text-white px-4 rounded-xl"
                onClick={handleAddToCart}
            >
                +
            </button>
        </div>
        );
    }