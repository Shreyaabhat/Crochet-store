const Review = require('../models/Review');
const Artisan = require('../models/Artisan');

exports.createReview = async (req, res) => {
  try {
    const { productId, orderId, rating, comment } = req.body;

    // Check if already reviewed
    const existingReview = await Review.findOne({
      userId: req.user.id,
      productId,
      orderId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this product'
      });
    }

    const product = await Product.findById(productId);
    
    const review = await Review.create({
      userId: req.user.id,
      productId,
      artisanId: product.artisanId,
      orderId,
      rating,
      comment
    });

    // Update product rating
    const reviews = await Review.find({ productId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    await Product.findByIdAndUpdate(productId, {
      rating: avgRating,
      totalReviews: reviews.length
    });

    // Update artisan rating
    const artisanReviews = await Review.find({ artisanId: product.artisanId });
    const artisanAvgRating = artisanReviews.reduce((sum, r) => sum + r.rating, 0) / artisanReviews.length;
    
    await Artisan.findByIdAndUpdate(product.artisanId, {
      rating: artisanAvgRating,
      totalReviews: artisanReviews.length
    });

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      review
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

exports.getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const reviews = await Review.find({ productId })
      .populate('userId', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Review.countDocuments({ productId });

    res.json({
      success: true,
      reviews,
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
