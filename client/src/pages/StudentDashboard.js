import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom'; // 1. Import Link

const StudentDashboard = () => {
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchVendors = async () => {
            if (!user) return;
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                
                const { data } = await axios.get('http://localhost:5001/api/student/vendors', config);
                setVendors(data);
            } catch (error) {
                console.error('Failed to fetch vendors', error);
            } finally {
                setLoading(false);
            }
        };

        fetchVendors();
    }, [user]);

    if (loading) return <p className="text-center mt-8">Loading vendors...</p>;

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold mb-6">Available Food Vendors</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vendors.map((vendor) => (
                    <div key={vendor._id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                        <h2 className="text-2xl font-semibold mb-2">{vendor.shopName}</h2>
                        <p className="text-gray-600 mb-4">Proprietor: {vendor.name}</p>
                        {/* 2. Wrap the button in a Link component */}
                        <Link 
                            to={`/vendor/${vendor._id}/menu`} 
                            className="w-full text-center block bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            View Menu
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StudentDashboard;