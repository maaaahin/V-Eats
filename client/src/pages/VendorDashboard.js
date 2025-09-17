import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const VendorDashboard = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [orders, setOrders] = useState([]);
    const [view, setView] = useState('orders'); // 'orders' or 'menu'
    const { user } = useContext(AuthContext);

    // Form state for adding/editing menu items
    const [form, setForm] = useState({ id: null, name: '', description: '', price: '' });

    const config = {
        headers: {
            Authorization: `Bearer ${user?.token}`,
        },
    };

    const fetchMenuItems = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/vendor/menu', config);
            setMenuItems(data);
        } catch (error) {
            console.error('Failed to fetch menu items', error);
        }
    };
    
    const fetchOrders = async () => {
        try {
            const { data } = await axios.get('http://localhost:5001/api/vendor/orders', config);
            setOrders(data);
        } catch (error) {
            console.error('Failed to fetch orders', error);
        }
    };

    useEffect(() => {
        if (user) {
            fetchMenuItems();
            fetchOrders();
        }
    }, [user]);

    const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const { id, name, description, price } = form;
        const payload = { name, description, price: Number(price) };

        try {
            if (id) { // Editing existing item
                await axios.put(`http://localhost:5001/api/vendor/menu/${id}`, payload, config);
            } else { // Adding new item
                await axios.post('http://localhost:5001/api/vendor/menu', payload, config);
            }
            setForm({ id: null, name: '', description: '', price: '' }); // Reset form
            fetchMenuItems(); // Refresh menu
        } catch (error) {
            console.error('Failed to save menu item', error);
        }
    };

    const handleEditClick = (item) => {
        setForm({ id: item._id, name: item.name, description: item.description, price: item.price });
    };

    const handleDelete = async (itemId) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await axios.delete(`http://localhost:5001/api/vendor/menu/${itemId}`, config);
                fetchMenuItems(); // Refresh menu
            } catch (error) {
                console.error('Failed to delete menu item', error);
            }
        }
    };

    const handleCompleteOrder = async (orderId) => {
         try {
            await axios.put(`http://localhost:5001/api/vendor/orders/${orderId}/complete`, {}, config);
            fetchOrders(); // Refresh orders
         } catch (error) {
            console.error('Failed to complete order', error);
         }
    };


    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Vendor Dashboard</h1>
            <div className="flex mb-6 border-b">
                <button onClick={() => setView('orders')} className={`px-4 py-2 text-lg ${view === 'orders' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
                    Incoming Orders ({orders.filter(o => o.status === 'Pending').length})
                </button>
                <button onClick={() => setView('menu')} className={`px-4 py-2 text-lg ${view === 'menu' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
                    Manage Menu
                </button>
            </div>

            {view === 'orders' && (
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Incoming Orders</h2>
                    <div className="space-y-4">
                        {orders.map(order => (
                             <div key={order._id} className="bg-white p-4 rounded-lg shadow-md border">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold">Order ID: {order._id.slice(-6)}</p>
                                        <p className="text-sm text-gray-600">Student: {order.student.name} ({order.student.email})</p>
                                        <p className="text-sm text-gray-600">Placed at: {new Date(order.createdAt).toLocaleString()}</p>
                                    </div>
                                    <span className={`px-3 py-1 text-sm rounded-full ${order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'}`}>{order.status}</span>
                                </div>
                                <div className="mt-4">
                                    <h4 className="font-semibold">Items:</h4>
                                    <ul className="list-disc list-inside">
                                        {order.items.map(item => (
                                            <li key={item._id}>{item.menuItem.name} x {item.quantity} - ₹{(item.menuItem.price * item.quantity).toFixed(2)}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="text-right font-bold mt-2">Total: ₹{order.totalAmount.toFixed(2)}</div>
                                {order.status === 'Pending' && (
                                    <div className="text-right mt-4">
                                        <button onClick={() => handleCompleteOrder(order._id)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                                            Mark as Completed
                                        </button>
                                    </div>
                                )}
                             </div>
                        ))}
                    </div>
                </div>
            )}

            {view === 'menu' && (
                 <div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                             <div className="bg-white p-6 rounded-lg shadow-md border">
                                <h2 className="text-2xl font-semibold mb-4">{form.id ? 'Edit Menu Item' : 'Add New Item'}</h2>
                                <form onSubmit={handleFormSubmit}>
                                    <div className="mb-4">
                                        <label className="block text-gray-700">Name</label>
                                        <input name="name" value={form.name} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required />
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700">Description</label>
                                        <textarea name="description" value={form.description} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" rows="3"></textarea>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700">Price (₹)</label>
                                        <input name="price" type="number" value={form.price} onChange={handleFormChange} className="w-full px-3 py-2 border rounded" required />
                                    </div>
                                    <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">{form.id ? 'Update Item' : 'Add Item'}</button>
                                    {form.id && <button type="button" onClick={() => setForm({id: null, name: '', description: '', price: ''})} className="w-full mt-2 bg-gray-300 text-black py-2 rounded hover:bg-gray-400">Cancel Edit</button>}
                                </form>
                            </div>
                        </div>

                        <div className="lg:col-span-2">
                             <div className="bg-white p-6 rounded-lg shadow-md border">
                                <h2 className="text-2xl font-semibold mb-4">Current Menu</h2>
                                <div className="space-y-3">
                                    {menuItems.map(item => (
                                        <div key={item._id} className="flex justify-between items-center p-3 border rounded-lg">
                                            <div>
                                                <p className="font-bold">{item.name} - ₹{item.price}</p>
                                                <p className="text-sm text-gray-600">{item.description}</p>
                                            </div>
                                            <div className="flex space-x-2">
                                                <button onClick={() => handleEditClick(item)} className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm">Edit</button>
                                                <button onClick={() => handleDelete(item._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">Delete</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VendorDashboard;