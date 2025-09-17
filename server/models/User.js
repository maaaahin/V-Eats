const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ['student', 'vendor', 'admin'],
        required: true,
    },
    // Vendor specific fields
    shopName: { type: String },
    isApproved: { type: Boolean, default: false },
});

module.exports = mongoose.model('User', UserSchema);