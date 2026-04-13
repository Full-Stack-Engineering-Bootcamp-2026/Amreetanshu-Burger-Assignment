import { useDispatch } from "react-redux";
import { fetchProducts } from "../slices/productSlice";


export default function Header() {
    const dispatch = useDispatch();

    return(
        <div className="bg-yellow-400 p-4 text-center">
            <h1 className="text-3xl font-bold ">Weekend Burgers 🍔 </h1>

            <div className="mt-2 space-x-2">
                <button onClick={()=> dispatch(fetchProducts())}>All Products</button>
                <button onClick={()=> dispatch(fetchProducts("?type=veg"))}>Veg</button>
                <button onClick={()=> dispatch(fetchProducts("?type=nonveg"))}>Non-Veg</button>
                
            </div>

        </div>
    );
}
