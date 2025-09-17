const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const User = require('../models/User');

// @desc    Get all orders for the logged-in vendor
// @route   GET /api/vendor/orders
// @access  Private (Vendor only)
exports.getVendorOrders = async (req, res) => {
    try {
        // Find orders where the vendor ID matches the logged-in user's ID
        const orders = await Order.find({ vendor: req.user.id })
            .populate('student', 'name email') // Populate student details
            .populate('items.menuItem', 'name price') // Populate menu item details
            .sort({ createdAt: -1 }); // Show newest orders first

        res.json(orders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Update an order's status to 'Completed'
// @route   PUT /api/vendor/orders/:orderId/complete
// @access  Private (Vendor only)
exports.updateOrderStatus = async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId);

        if (!order) {
            return res.status(404).json({ msg: 'Order not found' });
        }

        // Make sure the order belongs to the vendor trying to update it
        if (order.vendor.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        order.status = 'Completed';
        await order.save();

        res.json(order);
    } catch (err)
    {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get the menu for the logged-in vendor
// @route   GET /api/vendor/menu
// @access  Private (Vendor only)
exports.getVendorMenu = async (req, res) => {
    try {
        const menuItems = await MenuItem.find({ vendor: req.user.id });
        res.json(menuItems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Add a new item to the menu
// @route   POST /api/vendor/menu
// @access  Private (Vendor only)
exports.addMenuItem = async (req, res) => {
    const { name, description, price } = req.body;

    try {
        const newItem = new MenuItem({
            name,
            description,
            price,
            vendor: req.user.id,
        });

        const menuItem = await newItem.save();
        res.status(201).json(menuItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Update a menu item
// @route   PUT /api/vendor/menu/:itemId
// @access  Private (Vendor only)
exports.updateMenuItem = async (req, res) => {
    const { name, description, price } = req.body;

    try {
        let menuItem = await MenuItem.findById(req.params.itemId);

        if (!menuItem) {
            return res.status(404).json({ msg: 'Menu item not found' });
        }

        // Make sure the menu item belongs to the vendor trying to update it
        if (menuItem.vendor.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        menuItem = await MenuItem.findByIdAndUpdate(
            req.params.itemId,
            { $set: { name, description, price } },
            { new: true } // This option returns the document after update
        );

        res.json(menuItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Delete a menu item
// @route   DELETE /api/vendor/menu/:itemId
// @access  Private (Vendor only)
exports.deleteMenuItem = async (req, res) => {
    try {
        let menuItem = await MenuItem.findById(req.params.itemId);

        if (!menuItem) {
            return res.status(404).json({ msg: 'Menu item not found' });
        }

        // Make sure the menu item belongs to the vendor trying to delete it
        if (menuItem.vendor.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await MenuItem.findByIdAndDelete(req.params.itemId);

        res.json({ msg: 'Menu item removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};