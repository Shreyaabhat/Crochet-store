const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrderById,
  getMyOrders,
  getOrders,
  createPaymentOrder,
  updateOrderToPaid,
  updateOrderToDelivered,
  updateOrderStatus,
  cancelOrder
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/auth');

// User routes - these must come BEFORE routes with :id parameter
router.post('/', protect, createOrder);
router.get('/myorders', protect, getMyOrders);

// Payment routes
router.post('/:id/payment', protect, createPaymentOrder);
router.put('/:id/pay', protect, updateOrderToPaid);

// Order management
router.delete('/:id', protect, cancelOrder);

// Admin routes
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);
router.put('/:id/status', protect, admin, updateOrderStatus);

// Get specific order (must be after /myorders)
router.get('/:id', protect, getOrderById);

// Get all orders - Admin only (must be at the end)
router.get('/', protect, admin, getOrders);

module.exports = router;