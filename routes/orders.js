
// backend/routes/order.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No order items' });
    }

    // Get artisan from first product
    const firstProduct = await Product.findById(items[0].product).populate('artisan');
    const artisanId = firstProduct.artisan._id;

    // Verify all products are from same artisan
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (product.artisan.toString() !== artisanId.toString()) {
        return res.status(400).json({
          success: false,
          message: 'All items must be from the same artisan'
        });
      }
    }

    // Calculate totals
    let itemsTotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      itemsTotal += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.images[0]?.url,
        price: product.price,
        quantity: item.quantity,
        customization: item.customization
      });
    }

    const shippingFee = 50;
    const tax = itemsTotal * 0.18;
    const platformFee = itemsTotal * 0.05;
    const total = itemsTotal + shippingFee + tax;

    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findById(artisanId);
    const commission = (itemsTotal * artisan.commission) / 100;
    const artisanEarnings = itemsTotal - commission;

    const order = await Order.create({
      customer: req.user._id,
      artisan: artisanId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      pricing: {
        itemsTotal,
        shippingFee,
        tax,
        platformFee,
        total
      },
      artisanEarnings,
      platformCommission: commission
    });

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/orders
// @desc    Get user orders
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate('artisan')
      .populate({
        path: 'artisan',
        populate: { path: 'user', select: 'name' }
      })
      .sort('-createdAt');

    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email phone')
      .populate('artisan')
      .populate({
        path: 'artisan',
        populate: { path: 'user', select: 'name phone' }
      })
      .populate('items.product');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check authorization
    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findOne({ user: req.user._id });

    const isCustomer = order.customer._id.toString() === req.user._id.toString();
    const isArtisan = artisan && order.artisan._id.toString() === artisan._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isCustomer && !isArtisan && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Artisan)
// @access  Private/Artisan
router.put('/:id/status', protect, authorize('artisan', 'admin'), async (req, res) => {
  try {
    const { status, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.orderStatus = status;
    order.statusHistory.push({
      status,
      note,
      updatedBy: req.user._id
    });

    if (status === 'delivered') {
      order.deliveredAt = Date.now();
    }

    await order.save();

    res.json({ success: true, message: 'Order status updated', order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

