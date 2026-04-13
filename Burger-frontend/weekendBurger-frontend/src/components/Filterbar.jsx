
import { useDispatch } from "react-redux";
import { useState } from "react";
import { fetchProducts } from "../slices/productSlice";

export default function FilterBar() {
    const dispatch = useDispatch();

    const [type, setType] = useState("");
    const [category, setCategory] = useState("");
    const [search, setSearch] = useState("");
    const [showCategories, setShowCategories] = useState(false);

    const applyFilters = (type ,category,search) => {
        
        dispatch(fetchProducts({type, category, search }))
        
    };

    return (
        <div className="bg-gray-900 text-white p-6 space-y-6">

            
            <div className="flex justify-center">
                <input
                    type="text"
                    placeholder="Search burgers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="px-4 py-2 w-1/2 rounded-l text-black"
                />

                <button
                    onClick={() => applyFilters(type, category, search)}
                    className="bg-yellow-400 px-4 py-2 rounded-r text-black font-bold"
                >
                    Search
                </button>
            </div>

            
            <div className="flex justify-center gap-6">

            
                <div
                    className={`cursor-pointer p-4 rounded-lg w-32 text-center ${type === "" ? "bg-yellow-400 text-black" : "bg-gray-700"
                        }`}
                    onClick={() => {
                        setType("");
                        applyFilters("", category);
                    }}
                >
                    All 🍽
                </div>

                
                <div
                    className={`cursor-pointer p-4 rounded-lg w-32 text-center ${type === "VEG" ? "bg-green-500" : "bg-gray-700"
                        }`}
                    onClick={() => {
                        setType("VEG");
                        applyFilters("VEG", category);
                    }}
                >
                    Veg 🥗
                </div>

                
                <div
                    className={`cursor-pointer p-4 rounded-lg w-32 text-center ${type === "NONVEG" ? "bg-red-500" : "bg-gray-700"
                        }`}
                    onClick={() => {
                        setType("NONVEG");
                        applyFilters("NONVEG", category);
                    }}
                >
                    Non-Veg 🍗
                </div>

            </div>

            
            <div className="flex justify-center">
                <button
                    onClick={() => setShowCategories(!showCategories)}
                    className="bg-gray-700 px-6 py-2 rounded"
                >
                    Choose Category ⬇
                </button>
            </div>

            {showCategories && (
                <div className="flex justify-center gap-4 flex-wrap">

                    {["BURGER", "FRIES", "DRINK", "SIDES"].map(cat => (
                        <button
                            key={cat}
                            className={`px-4 py-2 rounded ${category === cat ? "bg-yellow-500 text-black" : "bg-gray-700"
                                }`}
                            onClick={() => {
                                const newCategory = category === cat ? "" : cat;
                                setCategory(newCategory);
                                applyFilters(type, newCategory);
                            }}
                        >
                            {cat}
                        </button>
                    ))}

                </div>
            )}

        </div>
    );
}			