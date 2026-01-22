// backend/controllers/orderController.js
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const OrderTracking = require('../models/OrderTracking');
const { sendEmail } = require('../utils/emailService');

// Create order
exports.createOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod, paymentId } = req.body;

    // Get user's cart
    const cart = await Cart.findOne({ userId: req.user.id })
      .populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cart is empty' 
      });
    }

    // Verify stock availability
    for (const item of cart.items) {
      if (item.productId.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `${item.productId.name} has insufficient stock`
        });
      }
    }

    // Calculate totals
    const subtotal = cart.items.reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
    const tax = subtotal * 0.18; // 18% tax
    const shippingCharges = 100;
    const totalAmount = subtotal + tax + shippingCharges;

    // Create order
    const order = await Order.create({
      userId: req.user.id,
      items: cart.items.map(item => ({
        productId: item.productId._id,
        artisanId: item.productId.artisanId,
        name: item.productId.name,
        price: item.price,
        quantity: item.quantity,
        image: item.productId.images[0]
      })),
      shippingAddress,
      paymentMethod,
      paymentId,
      subtotal,
      tax,
      shippingCharges,
      totalAmount,
      orderStatus: 'pending'
    });

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.productId._id, {
        $inc: { stock: -item.quantity, soldCount: item.quantity }
      });
    }

    // Create order tracking
    await OrderTracking.create({
      orderId: order._id,
      status: 'pending',
      description: 'Order placed successfully'
    });

    // Clear cart
    await Cart.findOneAndUpdate(
      { userId: req.user.id },
      { items: [], totalAmount: 0 }
    );

    // Send confirmation email
    await sendEmail({
      to: req.user.email,
      subject: 'Order Confirmation',
      text: `Your order #${order._id} has been placed successfully.`
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get user orders
exports.getUserOrders = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = { userId: req.user.id };
    if (status) query.orderStatus = status;

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Order.countDocuments(query);

    res.json({
      success: true,
      orders,
      totalPages: Math.ceil(count / limit),
      currentPage: page
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('userId', 'name email');

    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    // Verify user owns the order
    if (order.userId._id.toString() !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized' 
      });
    }

    const tracking = await OrderTracking.find({ orderId: order._id })
      .sort({ createdAt: 1 });

    res.json({ 
      success: true, 
      order, 
      tracking 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Update order status (Artisan/Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, trackingNumber } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    order.orderStatus = status;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    await order.save();

    // Add tracking update
    await OrderTracking.create({
      orderId: order._id,
      status,
      description: `Order ${status}`
    });

    res.json({
      success: true,
      message: 'Order status updated',
      order
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Cancel order
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ 
        success: false, 
        message: 'Order not found' 
      });
    }

    if (order.userId.toString() !== req.user.id) {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized' 
      });
    }

    if (order.orderStatus !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled at this stage'
      });
    }

    order.orderStatus = 'cancelled';
    await order.save();

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity, soldCount: -item.quantity }
      });
    }

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};