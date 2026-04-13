
import { useEffect, useState } from "react";
import  {getOrdersApi} from "../services/orderService";

export default function Orders() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await getOrdersApi();
            setOrders(res);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white p-6">

            <h1 className="text-3xl font-bold text-center mb-6">
                📦 Orders
            </h1>

            <div className="max-w-4xl mx-auto space-y-4">

                {orders.length === 0 ? (
                    <p className="text-center text-gray-400">
                        No orders yet
                    </p>
                ) : (
                    orders.map(order => (
                        <div
                            key={order.id}
                            className="bg-gray-900 p-4 rounded-lg"
                        >
                        
                            <div className="flex justify-between mb-2">
                                <div>
                                    <h2 className="font-bold text-lg">
                                        {order.name}
                                    </h2>
                                    <p className="text-gray-400 text-sm">
                                        {order.email}
                                    </p>
                                </div>

                                <p className="text-xs text-gray-500">
                                    {new Date(order.createdAt).toLocaleString()}
                                </p>
                            </div>

                            
                            <div className="flex justify-between mt-3">
                                <p>Actual: ₹{order.actualAmount}</p>
                                <p className="text-green-400">
                                    Optimized: ₹{order.optimizedAmount}
                                </p>
                            </div>

                            
                            <p className="text-yellow-400 mt-1">
                                Saved: ₹{order.actualAmount - order.optimizedAmount}
                            </p>

                    
                            <div className="mt-2">
                                <h3 className="font-semibold text-sm">
                                    Combos Applied:
                                </h3>

                                {order.appliedCombos ? (
                                    <pre className="text-xs text-gray-400">
                                        {JSON.stringify(order.appliedCombos, null, 2)}
                                    </pre>
                                ) : (
                                    <p className="text-gray-500 text-sm">
                                        No combos
                                    </p>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}			