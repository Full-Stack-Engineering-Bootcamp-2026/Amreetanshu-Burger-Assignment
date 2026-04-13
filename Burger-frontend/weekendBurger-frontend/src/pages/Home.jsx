import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchProducts } from "../slices/productSlice";
import Navbar from "../components/Navbar";
import FilterBar from "../components/Filterbar";
import ProductCard from "../components/ProductCard";

export default function Home() {
    const dispatch = useDispatch();
    const products = useSelector(state => state.products.items);

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);     

    return(
        <div>
            <Navbar/>
            {/* <Header/> */}
            <FilterBar/>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {products.map(p => (
                <ProductCard key={p.id} product={p} />
            ))}

            </div>
           
        </div>
    );
}