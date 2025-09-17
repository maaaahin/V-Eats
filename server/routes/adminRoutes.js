const express = require('express');
const router = express.Router();
const {
    getAllVendors,
    approveVendor,
    removeVendor,
    getAllOrders, // 1. Import the new function
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('admin'));

router.route('/vendors').get(getAllVendors);
router.route('/vendors/:vendorId/approve').put(approveVendor);
router.route('/vendors/:vendorId').delete(removeVendor);

router.route('/orders').get(getAllOrders); // 2. Add the new route

module.exports = router;