import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const [vendors, setVendors] = useState([]);
    const [orders, setOrders] = useState([]);
    const { user } = useContext(AuthContext);
    const [loading, setLoading] = useState(true);

    // This function fetches all necessary data for the admin dashboard.
    const fetchData = async () => {
        try {
            // Create the config object here to ensure it uses the latest user token.
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };

            // Fetch vendors and orders in parallel for better performance.
            const [vendorsRes, ordersRes] = await Promise.all([
                axios.get('http://localhost:5001/api/admin/vendors', config),
                axios.get('http://localhost:5001/api/admin/orders', config)
            ]);
            setVendors(vendorsRes.data);
            setOrders(ordersRes.data);
        } catch (error) {
            console.error('Failed to fetch admin data', error);
        } finally {
            setLoading(false);
        }
    };

    // useEffect hook to fetch data when the component mounts or the user changes.
    useEffect(() => {
        if (user) {
            setLoading(true);
            fetchData();
        } else {
            setLoading(false);
        }
    }, [user]);
    
    // Handler for approving a vendor's registration.
    const handleApprove = async (vendorId) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5001/api/admin/vendors/${vendorId}/approve`, {}, config);
            fetchData(); // Refresh all data after the action.
        } catch (error) {
            console.error('Failed to approve vendor', error);
        }
    };
    
    // Handler for removing a vendor.
    const handleRemove = async (vendorId) => {
        if (window.confirm('Are you sure you want to remove this vendor? This will delete their menu and cannot be undone.')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5001/api/admin/vendors/${vendorId}`, config);
                fetchData(); // Refresh all data.
            } catch (error) {
                console.error('Failed to remove vendor', error);
            }
        }
    };

    // Handler for approving a pending order.
    const handleApproveOrder = async (orderId) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5001/api/admin/orders/${orderId}/approve`, {}, config);
            fetchData(); // Refresh data to show the updated status.
        } catch (error) {
            console.error('Failed to approve order', error);
        }
    };

    // Handler for rejecting a pending order.
    const handleRejectOrder = async (orderId) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5001/api/admin/orders/${orderId}/reject`, {}, config);
            fetchData(); // Refresh data.
        } catch (error) {
            console.error('Failed to reject order', error);
        }
    };

    // Helper function to get color-coded styles for different order statuses.
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-200 text-yellow-800';
            case 'Approved': return 'bg-blue-200 text-blue-800';
            case 'Completed': return 'bg-green-200 text-green-800';
            case 'Rejected': return 'bg-red-200 text-red-800';
            default: return 'bg-gray-200 text-gray-800';
        }
    };

    // Display a loading message while data is being fetched.
    if (loading) {
        return <p className="text-center mt-8 text-xl">Loading dashboard...</p>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Vendor Management Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4">Vendor Management</h2>
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {vendors.length > 0 ? vendors.map(vendor => (
                            <div key={vendor._id} className="flex items-center justify-between p-4 border rounded-lg">
                                <div>
                                    <p className="font-bold">{vendor.shopName}</p>
                                    <p className="text-sm text-gray-600">{vendor.email}</p>
                                    <p className={`text-sm font-semibold ${vendor.isApproved ? 'text-green-600' : 'text-yellow-600'}`}>
                                        {vendor.isApproved ? 'Approved' : 'Pending Approval'}
                                    </p>
                                </div>
                                <div className="flex flex-col space-y-2 items-end">
                                    {!vendor.isApproved && (
                                        <button onClick={() => handleApprove(vendor._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm w-20 text-center">
                                            Approve
                                        </button>
                                    )}
                                    <button onClick={() => handleRemove(vendor._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm w-20 text-center">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        )) : <p>No vendors found.</p>}
                    </div>
                </div>

                {/* Recent Orders Section */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4">Recent Orders</h2>
                    <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                        {orders.length > 0 ? orders.map(order => (
                            <div key={order._id} className="p-4 border rounded-lg">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-gray-800">{order.vendor.shopName}</p>
                                        <p className="text-sm text-gray-600">Student: {order.student.name}</p>
                                        <p className="text-sm text-gray-500">Order #{order._id.slice(-8)}</p>
                                    </div>
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>
                                <p className="text-right font-bold mt-2">Total: ₹{order.totalAmount.toFixed(2)}</p>
                                {order.status === 'Pending' && (
                                    <div className="flex justify-end space-x-2 mt-4">
                                        <button onClick={() => handleApproveOrder(order._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm">
                                            Approve
                                        </button>
                                        <button onClick={() => handleRejectOrder(order._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm">
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        )) : <p>No orders have been placed yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;