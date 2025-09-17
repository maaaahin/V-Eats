import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const [vendors, setVendors] = useState([]);
    const { user } = useContext(AuthContext);

    const fetchVendors = async () => {
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.get('http://localhost:5001/api/admin/vendors', config);
            setVendors(data);
        } catch (error) {
            console.error('Failed to fetch vendors', error);
        }
    };

    useEffect(() => {
        if(user) fetchVendors();
    }, [user]);
    
    const handleApprove = async (vendorId) => {
        try {
             const config = { headers: { Authorization: `Bearer ${user.token}` } };
             await axios.put(`http://localhost:5001/api/admin/vendors/${vendorId}/approve`, {}, config);
             fetchVendors(); // Refresh the list
        } catch (error) {
            console.error('Failed to approve vendor', error);
        }
    };
    
    const handleRemove = async (vendorId) => {
         if (window.confirm('Are you sure you want to remove this vendor? This action cannot be undone.')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5001/api/admin/vendors/${vendorId}`, config);
                fetchVendors(); // Refresh the list
            } catch (error) {
                console.error('Failed to remove vendor', error);
            }
         }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold mb-4">Vendor Management</h2>
                <div className="space-y-4">
                    {vendors.map(vendor => (
                        <div key={vendor._id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <p className="font-bold">{vendor.shopName}</p>
                                <p className="text-sm text-gray-600">{vendor.email}</p>
                                <p className={`text-sm font-semibold ${vendor.isApproved ? 'text-green-600' : 'text-yellow-600'}`}>
                                    {vendor.isApproved ? 'Approved' : 'Pending Approval'}
                                </p>
                            </div>
                            <div className="flex space-x-2">
                                {!vendor.isApproved && (
                                    <button onClick={() => handleApprove(vendor._id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                                        Approve
                                    </button>
                                )}
                                <button onClick={() => handleRemove(vendor._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;