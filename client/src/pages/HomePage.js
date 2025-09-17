import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="flex flex-col items-center justify-center text-center mt-20">
            <h1 className="text-5xl font-bold mb-4">Welcome to CampusBites</h1>
            <p className="text-lg text-gray-600 mb-8">
                Your one-stop platform for ordering food from all your favorite campus vendors.
            </p>
            <div>
                <Link
                    to="/student/dashboard"
                    className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-blue-600 transition duration-300 mr-4"
                >
                    Order Now
                </Link>
                <Link
                    to="/register"
                    className="bg-green-500 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-green-600 transition duration-300"
                >
                    Become a Vendor
                </Link>
            </div>
        </div>
    );
};

export default HomePage;