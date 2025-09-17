const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        // Clear existing data
        await Order.deleteMany();
        await MenuItem.deleteMany();
        await User.deleteMany();

        // Hash passwords
        const salt = await bcrypt.genSalt(10);
        const studentPassword = await bcrypt.hash('password123', salt);
        const vendorPassword = await bcrypt.hash('password123', salt);
        const adminPassword = await bcrypt.hash('password123', salt);

        // Create Users
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: adminPassword,
            role: 'admin',
        });

        const studentUser = await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: studentPassword,
            role: 'student',
        });

        const vendorUser1 = await User.create({
            name: 'Pizza Place Owner',
            email: 'pizza@example.com',
            password: vendorPassword,
            role: 'vendor',
            shopName: 'Campus Pizza',
            isApproved: true,
        });

        const vendorUser2 = await User.create({
            name: 'Burger Joint Owner',
            email: 'burger@example.com',
            password: vendorPassword,
            role: 'vendor',
            shopName: 'The Burger Hub',
            isApproved: true,
        });

        const pendingVendor = await User.create({
            name: 'Pending Cafe Owner',
            email: 'pending@example.com',
            password: vendorPassword,
            role: 'vendor',
            shopName: 'Waiting Cafe',
            isApproved: false,
        });

        // Create Menu Items
        const pizza = await MenuItem.create({
            name: 'Margherita Pizza',
            description: 'Classic cheese and tomato pizza.',
            price: 150,
            vendor: vendorUser1._id,
        });

        const pasta = await MenuItem.create({
            name: 'Penne Alfredo',
            description: 'Creamy white sauce pasta.',
            price: 180,
            vendor: vendorUser1._id,
        });

        const burger = await MenuItem.create({
            name: 'Classic Cheeseburger',
            description: 'Juicy beef patty with cheese and lettuce.',
            price: 120,
            vendor: vendorUser2._id,
        });

        const fries = await MenuItem.create({
            name: 'French Fries',
            description: 'Crispy salted fries.',
            price: 80,
            vendor: vendorUser2._id,
        });
        
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // destroyData(); // You can create a destroyData function
} else {
    importData();
}