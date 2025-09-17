const express = require('express');
const router = express.Router();
const { getVendors, getVendorMenu, createOrder, getOrderHistory } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect, authorize('student'));

router.get('/vendors', getVendors);
router.get('/vendors/:vendorId/menu', getVendorMenu);
router.post('/orders', createOrder);
router.get('/orders', getOrderHistory);

module.exports = router;