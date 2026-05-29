const express = require('express');
const router = express.Router();
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// All routes require admin
router.use(protect, authorize('admin'));

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: 'customer' });
    const totalArtisans = await Artisan.countDocuments({ isApproved: true });
    const pendingArtisans = await Artisan.countDocuments({ isApproved: false });
    const totalProducts = await Product.countDocuments({ isApproved: true });
    const pendingProducts = await Product.countDocuments({ isApproved: false });
    const totalOrders = await Order.countDocuments();

    const revenueResult = await Order.aggregate([
      { $match: { 'paymentDetails.status': 'completed' } },
      { $group: { _id: null, total: { $sum: '$pricing.total' } } }
    ]);

    const platformRevenue = await Order.aggregate([
      { $match: { 'paymentDetails.status': 'completed' } },
      { $group: { _id: null, total: { $sum: '$platformCommission' } } }
    ]);

    const recentOrders = await Order.find()
      .populate('customer', 'name')
      .populate('artisan', 'shopName')
      .sort('-createdAt')
      .limit(10);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalArtisans,
        pendingArtisans,
        totalProducts,
        pendingProducts,
        totalOrders,
        totalRevenue: revenueResult[0]?.total || 0,
        platformRevenue: platformRevenue[0]?.total || 0,
        recentOrders
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/admin/artisans/pending
// @desc    Get pending artisan applications
// @access  Private/Admin
router.get('/artisans/pending', async (req, res) => {
  try {
    const artisans = await Artisan.find({ isApproved: false })
      .populate('user', 'name email phone avatar')
      .sort('-createdAt');

    res.json({ success: true, artisans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/admin/artisans/:id/approve
// @desc    Approve artisan
// @access  Private/Admin
router.put('/artisans/:id/approve', async (req, res) => {
  try {
    const artisan = await Artisan.findById(req.params.id);

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan not found' });
    }

    artisan.isApproved = true;
    artisan.approvedAt = Date.now();
    await artisan.save();

    // Update user role
    await User.findByIdAndUpdate(artisan.user, { role: 'artisan' });

    res.json({ success: true, message: 'Artisan approved', artisan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/admin/artisans/:id/reject
// @desc    Reject artisan application
// @access  Private/Admin
router.put('/artisans/:id/reject', async (req, res) => {
  try {
    const { reason } = req.body;

    const artisan = await Artisan.findByIdAndUpdate(
      req.params.id,
      { rejectionReason: reason },
      { new: true }
    );

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan not found' });
    }

    res.json({ success: true, message: 'Application rejected', artisan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/admin/products/pending
// @desc    Get pending products
// @access  Private/Admin
router.get('/products/pending', async (req, res) => {
  try {
    const products = await Product.find({ isApproved: false })
      .populate('artisan', 'shopName')
      .populate({
        path: 'artisan',
        populate: { path: 'user', select: 'name' }
      })
      .sort('-createdAt');

    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/admin/products/:id/approve
// @desc    Approve product
// @access  Private/Admin
router.put('/products/:id/approve', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isApproved: true, approvedAt: Date.now() },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product approved', product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/admin/products/:id/reject
// @desc    Reject product
// @access  Private/Admin
router.put('/products/:id/reject', async (req, res) => {
  try {
    const { reason } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { rejectionReason: reason },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product rejected', product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/admin/orders
// @desc    Get all orders
// @access  Private/Admin
router.get('/orders', async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const filter = {};
    if (status) filter.orderStatus = status;

    const orders = await Order.find(filter)
      .populate('customer', 'name email')
      .populate('artisan', 'shopName')
      .sort('-createdAt')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(filter);

    res.json({
      success: true,
      orders,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;