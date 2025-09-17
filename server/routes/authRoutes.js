const express = require('express');
const router = express.Router();
const { registerStudent, registerVendor, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register/student', registerStudent);
router.post('/register/vendor', registerVendor);
router.post('/login', loginUser);
router.get('/me', protect, getMe);

module.exports = router;