import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const VendorMenuPage = () => {
    const { vendorId } = useParams();
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]);
    const [message, setMessage] = useState('');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get(`http://localhost:5001/api/student/vendors/${vendorId}/menu`, config);
                setMenuItems(data);
            } catch (error) {
                console.error('Failed to fetch menu', error);
            }
        };
        if (user) fetchMenu();
    }, [vendorId, user]);

    const addToCart = (item) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem._id === item._id);
            if (existingItem) {
                return prevCart.map(cartItem => 
                    cartItem._id === item._id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
                );
            }
            return [...prevCart, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(cartItem => cartItem._id === itemId);
            if (existingItem.quantity === 1) {
                return prevCart.filter(cartItem => cartItem._id !== itemId);
            }
            return prevCart.map(cartItem =>
                cartItem._id === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem
            );
        });
    };

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

    const placeOrder = async () => {
        if (cart.length === 0) {
            setMessage('Your cart is empty.');
            return;
        }
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const orderPayload = {
                vendorId,
                items: cart.map(item => ({ menuItem: item._id, quantity: item.quantity })),
                totalAmount: cartTotal
            };
            await axios.post('http://localhost:5001/api/student/orders', orderPayload, config);
            setMessage('Order placed successfully! Redirecting to your orders...');
            setTimeout(() => navigate('/orders'), 2000);
        } catch (error) {
            console.error('Failed to place order', error);
            setMessage('Failed to place order. Please try again.');
        }
    };
    
    const shopName = menuItems.length > 0 ? menuItems[0].vendor.shopName : 'Vendor';

    return (
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menu Items Section */}
            <div className="lg:col-span-2">
                <h1 className="text-3xl font-bold mb-6">Menu</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {menuItems.map(item => (
                        <div key={item._id} className="bg-white p-4 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold">{item.name}</h3>
                            <p className="text-gray-600 my-2">{item.description}</p>
                            <div className="flex justify-between items-center mt-4">
                                <p className="font-bold text-lg">₹{item.price.toFixed(2)}</p>
                                <button onClick={() => addToCart(item)} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Cart Section */}
            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-lg shadow-md sticky top-8">
                    <h2 className="text-2xl font-bold mb-4 border-b pb-2">Your Cart</h2>
                    {message && <p className="text-center mb-4 font-semibold text-blue-600">{message}</p>}
                    {cart.length === 0 ? (
                        <p>Your cart is empty.</p>
                    ) : (
                        <div className="space-y-4">
                            {cart.map(item => (
                                <div key={item._id} className="flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-gray-500">₹{item.price.toFixed(2)}</p>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => removeFromCart(item._id)} className="bg-gray-200 h-6 w-6 rounded-full">-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => addToCart(item)} className="bg-gray-200 h-6 w-6 rounded-full">+</button>
                                    </div>
                                </div>
                            ))}
                            <div className="border-t pt-4 mt-4">
                                <div className="flex justify-between font-bold text-xl">
                                    <span>Total</span>
                                    <span>₹{cartTotal.toFixed(2)}</span>
                                </div>
                                <button onClick={placeOrder} className="w-full mt-4 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 text-lg font-bold">
                                    Place Order
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VendorMenuPage;