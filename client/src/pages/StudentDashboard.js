import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = () => {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVendors = async () => {
            try {
                // Get token from localStorage
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const config = {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                };
                
                const { data } = await axios.get('http://localhost:5001/api/student/vendors', config);
                setVendors(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch vendors', error);
                setLoading(false);
            }
        };

        fetchVendors();
    }, []);

    if (loading) return <p>Loading vendors...</p>;

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">Available Food Vendors</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {vendors.map((vendor) => (
                    <div key={vendor._id} className="bg-white p-4 rounded shadow">
                        <h2 className="text-xl font-semibold">{vendor.shopName}</h2>
                        <p className="text-gray-600">{vendor.name}</p>
                        <button className="mt-2 bg-green-500 text-white px-3 py-1 rounded">
                            View Menu
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentDashboard;