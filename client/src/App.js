import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import VendorDashboard from './pages/VendorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import VendorMenuPage from './pages/VendorMenuPage';
import OrderHistoryPage from './pages/OrderHistoryPage';

function App() {
    return (
        <Router>
            <Navbar />
            <main className="container mx-auto px-4">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    
                    {/* Protected Student Routes */}
                    <Route path="/student/dashboard" element={<ProtectedRoute roles={['student']}><StudentDashboard /></ProtectedRoute>} />
                    <Route path="/vendor/:vendorId/menu" element={<ProtectedRoute roles={['student']}><VendorMenuPage /></ProtectedRoute>} />
                    <Route path="/orders" element={<ProtectedRoute roles={['student']}><OrderHistoryPage /></ProtectedRoute>} />
                    
                    {/* Protected Vendor Route */}
                    <Route path="/vendor/dashboard" element={<ProtectedRoute roles={['vendor']}><VendorDashboard /></ProtectedRoute>} />
                    
                    {/* Protected Admin Route */}
                    <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
                </Routes>
            </main>
        </Router>
    );
}
export default App;