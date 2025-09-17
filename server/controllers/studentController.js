const User = require('../models/User');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

// @desc    Get all approved vendors
// @route   GET /api/student/vendors
exports.getVendors = async (req, res) => {
    try {
        const vendors = await User.find({ role: 'vendor', isApproved: true }).select('-password');
        res.json(vendors);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get a vendor's menu
// @route   GET /api/student/vendors/:vendorId/menu
exports.getVendorMenu = async (req, res) => {
    try {
        const menuItems = await MenuItem.find({ vendor: req.params.vendorId });
        res.json(menuItems);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Create a new order
// @route   POST /api/student/orders
exports.createOrder = async (req, res) => {
    const { vendorId, items, totalAmount } = req.body;
    try {
        const order = new Order({
            student: req.user.id,
            vendor: vendorId,
            items: items,
            totalAmount: totalAmount
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get student's order history
// @route   GET /api/student/orders
exports.getOrderHistory = async (req, res) => {
    try {
        const orders = await Order.find({ student: req.user.id })
            .populate('vendor', 'shopName')
            .populate('items.menuItem', 'name price')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
};