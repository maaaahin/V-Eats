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

        // --- Create Users ---
        console.log('Creating base users...');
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

        // --- Create New Vendors ---
        console.log('Creating vendors...');
        const gazebo1Vendor = await User.create({
            name: 'Gazebo 1 Owner', email: 'gazebo1@example.com', password: vendorPassword, role: 'vendor', shopName: 'Gazebo 1', isApproved: true,
        });

        const gazebo2Vendor = await User.create({
            name: 'Gazebo 2 Owner', email: 'gazebo2@example.com', password: vendorPassword, role: 'vendor', shopName: 'Gazebo 2', isApproved: true,
        });

        const dakshinVendor = await User.create({
            name: 'Dakshin Owner', email: 'dakshin@example.com', password: vendorPassword, role: 'vendor', shopName: 'Dakshin', isApproved: true,
        });
        
        const lassiVendor = await User.create({
            name: 'Lassi House Owner', email: 'lassi@example.com', password: vendorPassword, role: 'vendor', shopName: 'Lassi House', isApproved: true,
        });

        const georgiaVendor = await User.create({
            name: 'Georgia Owner', email: 'georgia@example.com', password: vendorPassword, role: 'vendor', shopName: 'Georgia', isApproved: true,
        });

        const shawarmaVendor = await User.create({
            name: 'Shawarma House Owner', email: 'shawarma@example.com', password: vendorPassword, role: 'vendor', shopName: 'Shawarma House', isApproved: true,
        });
        
        const shirsVendor = await User.create({
            name: 'Shir\'s Owner', email: 'shirs@example.com', password: vendorPassword, role: 'vendor', shopName: 'Shir\'s', isApproved: true,
        });

        // --- Create New Menu Items ---
        console.log('Creating menu items...');
        await MenuItem.insertMany([
            // Gazebo 1
            { name: 'Bhel Puri', price: 50, vendor: gazebo1Vendor._id, description: 'A savory and tangy snack.' },
            { name: 'Pani Puri', price: 50, vendor: gazebo1Vendor._id, description: 'Hollow puris filled with spiced water.' },
            { name: 'Vada Pav', price: 50, vendor: gazebo1Vendor._id, description: 'The classic Mumbai street food.' },
            { name: 'Pav Bhaji', price: 80, vendor: gazebo1Vendor._id, description: 'Spiced mashed vegetables with soft bread.' },
            // Gazebo 2
            { name: 'Chicken Wrap', price: 80, vendor: gazebo2Vendor._id, description: 'Juicy chicken wrapped in a soft flatbread.' },
            { name: 'Paneer Wrap', price: 70, vendor: gazebo2Vendor._id, description: 'Spiced paneer wrapped in a soft flatbread.' },
            // Dakshin
            { name: 'Fried Rice', price: 110, vendor: dakshinVendor._id, description: 'Wok-tossed fried rice with vegetables.' },
            { name: 'Parotta with Curry', price: 140, vendor: dakshinVendor._id, description: 'Layered flatbread served with a side of curry.' },
            // Lassi House
            { name: 'Sweet Lassi', price: 60, vendor: lassiVendor._id, description: 'A refreshing sweet yogurt drink.' },
            { name: 'Sweet Lime', price: 40, vendor: lassiVendor._id, description: 'Freshly squeezed sweet lime juice.' },
            // Georgia
            { name: 'Club Sandwich', price: 100, vendor: georgiaVendor._id, description: 'A hearty multi-layered sandwich.' },
            { name: 'Burger', price: 80, vendor: georgiaVendor._id, description: 'A classic vegetable or chicken burger.' },
            // Shawarma House
            { name: 'BBQ Shawarma', price: 110, vendor: shawarmaVendor._id, description: 'Smoky BBQ flavored shawarma.' },
            { name: 'Mexico Shawarma', price: 110, vendor: shawarmaVendor._id, description: 'A spicy Mexican-style shawarma.' },
            // Shir's
            { name: 'Samosa', price: 40, vendor: shirsVendor._id, description: 'Crispy pastry with a savory filling.' },
            { name: 'Pasta', price: 100, vendor: shirsVendor._id, description: 'Your choice of pasta in a delicious sauce.' },
        ]);
        
        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Order.deleteMany();
        await MenuItem.deleteMany();
        await User.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}