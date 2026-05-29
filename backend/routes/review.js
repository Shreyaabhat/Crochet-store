// backend/routes/review.js
const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { product, order, rating, comment } = req.body;

    // Verify order and delivery
    const orderDoc = await Order.findById(order);
    if (!orderDoc || orderDoc.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    if (orderDoc.orderStatus !== 'delivered') {
      return res.status(400).json({
        success: false,
        message: 'Can only review delivered orders'
      });
    }

    // Check if already reviewed
    const existing = await Review.findOne({ product, customer: req.user._id });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product'
      });
    }

    const productDoc = await Product.findById(product);

    const review = await Review.create({
      product,
      artisan: productDoc.artisan,
      customer: req.user._id,
      order,
      rating,
      comment
    });

    // Update product rating
    const reviews = await Review.find({ product });
    const avgRating = reviews.reduce((acc, r) => r.rating + acc, 0) / reviews.length;

    productDoc.rating = avgRating;
    productDoc.numReviews = reviews.length;
    await productDoc.save();

    // Update artisan rating
    const Artisan = require('../models/Artisan');
    const artisanReviews = await Review.find({ artisan: productDoc.artisan });
    const artisanAvgRating = artisanReviews.reduce((acc, r) => r.rating + acc, 0) / artisanReviews.length;

    await Artisan.findByIdAndUpdate(productDoc.artisan, {
      rating: artisanAvgRating,
      totalReviews: artisanReviews.length
    });

    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/reviews/product/:productId
// @desc    Get product reviews
// @access  Public
router.get('/product/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      isApproved: true
    })
      .populate('customer', 'name avatar')
      .sort('-createdAt');

    res.json({ success: true, reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

