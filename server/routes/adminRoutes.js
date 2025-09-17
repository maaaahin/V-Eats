const express = require('express');
const router = express.Router();
const {
    getAllVendors,
    approveVendor,
    removeVendor,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Apply protect and authorize middleware to all routes in this file
router.use(protect, authorize('admin'));

router.route('/vendors').get(getAllVendors);
router.route('/vendors/:vendorId/approve').put(approveVendor);
router.route('/vendors/:vendorId').delete(removeVendor);

module.exports = router;