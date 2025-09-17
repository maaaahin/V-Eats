const User = require('../models/User');
const MenuItem = require('../models/MenuItem');

// @desc    Get all vendors (approved and pending)
// @route   GET /api/admin/vendors
// @access  Private (Admin only)
exports.getAllVendors = async (req, res) => {
    try {
        const vendors = await User.find({ role: 'vendor' }).select('-password');
        res.json(vendors);
    } catch (err) {
        console.error(err.message);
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
        console.error(err.message);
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

        // Optional: Also remove all menu items associated with this vendor
        await MenuItem.deleteMany({ vendor: req.params.vendorId });

        await User.findByIdAndDelete(req.params.vendorId);

        res.json({ msg: 'Vendor removed successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};