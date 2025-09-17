const express = require('express');
const router = express.Router();
const {
    getVendorOrders,
    updateOrderStatus,
    getVendorMenu,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
} = require('../controllers/vendorController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Apply protect and authorize middleware to all routes in this file
router.use(protect, authorize('vendor'));

// Routes for managing orders
router.route('/orders').get(getVendorOrders);
router.route('/orders/:orderId/complete').put(updateOrderStatus);

// Routes for managing the menu
router.route('/menu')
    .get(getVendorMenu)     // Get vendor's own menu
    .post(addMenuItem);     // Add a new item to the menu

router.route('/menu/:itemId')
    .put(updateMenuItem)    // Update a specific menu item
    .delete(deleteMenuItem);// Delete a specific menu item

module.exports = router;