import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user) return;
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5001/api/student/orders', config);
                setOrders(data);
            } catch (error) {
                console.error('Failed to fetch order history', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user]);

    if (loading) return <p className="text-center mt-8">Loading order history...</p>;

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold mb-6">My Order History</h1>
            <div className="space-y-6">
                {orders.length === 0 ? (
                    <p>You haven't placed any orders yet.</p>
                ) : (
                    orders.map(order => (
                        <div key={order._id} className="bg-white p-6 rounded-lg shadow-md border">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    {/* --- THIS IS THE FIX --- */}
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Order from {order.vendor?.shopName || '[Vendor No Longer Available]'}
                                    </h2>
                                    <p className="text-sm text-gray-500">Order ID: #{order._id.slice(-8)}</p>
                                    <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="border-t border-b py-2 my-2">
                                <h4 className="font-semibold mb-2">Items:</h4>
                                <ul className="list-disc list-inside text-gray-700">
                                    {order.items.map(item => (
                                        // Also add optional chaining here for safety
                                        <li key={item._id}>
                                            {item.menuItem?.name || '[Item Removed]'} x {item.quantity}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="text-right font-bold text-lg">Total: ₹{order.totalAmount.toFixed(2)}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default OrderHistoryPage;