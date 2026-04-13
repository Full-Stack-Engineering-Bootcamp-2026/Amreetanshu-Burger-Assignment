import { useEffect } from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchProducts } from "../slices/productSlice";
import ProductRow from "../components/ProductRow";
import Header from "../components/Header";
import Cart from "./Cart";

export default function Home() {
    const dispatch = useDispatch();
    const products = useSelector(state => state.products.items);

    useEffect(() => {
        dispatch(fetchProducts());
    }, []);     

    return(
        <div>
            <Header/>
            <Cart/>
            {products.map(p => (
                <ProductRow key={p.id} product={p} />
            ))}
        </div>
    );
}