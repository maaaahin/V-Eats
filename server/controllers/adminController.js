const User = require('../models/User');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');

// @desc    Get all vendors (approved and pending)
// @route   GET /api/admin/vendors
// @access  Private (Admin only)
exports.getAllVendors = async (req, res) => {
    try {
        const vendors = await User.find({ role: 'vendor' }).select('-password');
        res.json(vendors);
    } catch (err) {
        console.error("Error in getAllVendors:", err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Approve a vendor registration
// @route   PUT /api/admin/vendors/:vendorId/approve
// @access  Private (Admin only)
exports.approveVendor = async (req, res) => {
    try {
        const vendor = await User.findById(req.params.vendorId);

        if (!vendor || vendor.role !== 'vendor') {
            return res.status(404).json({ msg: 'Vendor not found' });
        }

        vendor.isApproved = true;
        await vendor.save();

        res.json({ msg: 'Vendor approved successfully', vendor });
    } catch (err) {
        console.error("Error in approveVendor:", err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Remove/delete a vendor
// @route   DELETE /api/admin/vendors/:vendorId
// @access  Private (Admin only)
exports.removeVendor = async (req, res) => {
    try {
        const vendor = await User.findById(req.params.vendorId);

        if (!vendor || vendor.role !== 'vendor') {
            return res.status(404).json({ msg: 'Vendor not found' });
        }

        // Also remove all menu items associated with this vendor
        await MenuItem.deleteMany({ vendor: req.params.vendorId });

        await User.findByIdAndDelete(req.params.vendorId);

        res.json({ msg: 'Vendor removed successfully' });
    } catch (err) {
        console.error("Error in removeVendor:", err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get all orders from all vendors
// @route   GET /api/admin/orders
// @access  Private (Admin only)
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate('student', 'name email')
            .populate('vendor', 'shopName')
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (err) {
        console.error("Error in getAllOrders:", err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Approve an order
// @route   PUT /api/admin/orders/:orderId/approve
// @access  Private (Admin only)
exports.approveOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId);
        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }
        order.status = 'Approved';
        await order.save();
        res.json(order);
    } catch (err) {
        console.error("Error in approveOrder:", err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Reject an order
// @route   PUT /api/admin/orders/:orderId/reject
// @access  Private (Admin only)
exports.rejectOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId);
        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }
        order.status = 'Rejected';
        await order.save();
        res.json(order);
    } catch (err) {
        console.error("Error in rejectOrder:", err.message);
        res.status(500).send('Server Error');
    }
};