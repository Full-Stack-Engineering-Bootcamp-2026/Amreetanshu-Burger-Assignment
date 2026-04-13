import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ()=>{
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.items);
    const totalItems = cartItems.reduce((sum,item) => sum + item.quantity,0);

    return(
        <div className="bg-black text-white shadow-md px-6 py-3 flex justify-between items-center sticky">
            <div className="flex-1">
                <h1 className="text-2xl font-bold cursor-pointer text-yellow-400" onClick={()=>navigate("/")}>
                🍔 Weekend Burger
            </h1>
            </div>

            <div className="flex items-center gap-16">
                <button onClick={()=>navigate("/orders")} className="hover:text-yellow-400 transition">
                    Orders
                </button>
                <h2></h2>
                
            </div>

            <div className="relative cursor-pointer hover:text-yellow-400 transition" onClick={()=> navigate("/cart")}>
                🛒 Cart
                {totalItems >0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 px-2 py-0.5 rounded-full text-xs">
                        {totalItems}
                    </span>
                )}

            </div>

        </div>

        
    )
};

export default Navbar;