import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
    const [isVendor, setIsVendor] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [shopName, setShopName] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        const url = isVendor
            ? 'http://localhost:5001/api/auth/register/vendor'
            : 'http://localhost:5001/api/auth/register/student';
        
        const payload = isVendor
            ? { name, email, password, shopName }
            : { name, email, password };

        try {
            const { data } = await axios.post(url, payload);
            setMessage(data.message || 'Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="flex justify-center mt-10">
            <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
                
                <div className="flex justify-center mb-4 border-b">
                    <button onClick={() => setIsVendor(false)} className={`px-4 py-2 text-lg ${!isVendor ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
                        I'm a Student
                    </button>
                    <button onClick={() => setIsVendor(true)} className={`px-4 py-2 text-lg ${isVendor ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>
                        I'm a Vendor
                    </button>
                </div>

                {message && <p className="text-green-500 text-center mb-4">{message}</p>}
                {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700">Full Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700">Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    {isVendor && (
                        <div className="mb-6">
                            <label className="block text-gray-700">Shop Name</label>
                            <input type="text" value={shopName} onChange={(e) => setShopName(e.target.value)} className="w-full px-3 py-2 border rounded" required />
                        </div>
                    )}
                    <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;