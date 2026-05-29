// backend/routes/artisan.js
const express = require('express');
const router = express.Router();
const Artisan = require('../models/Artisan');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { uploadPortfolio } = require('../middleware/upload');

// @route   POST /api/artisan/apply
// @desc    Apply to become artisan
// @access  Private (Customer)
router.post('/apply', protect, uploadPortfolio.array('portfolio', 5), async (req, res) => {
  try {
    const { shopName, bio, craftType, location, socialLinks, bankDetails } = req.body;

    // Check if already applied
    const existing = await Artisan.findOne({ user: req.user._id });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied as an artisan'
      });
    }

    const portfolio = req.files ? req.files.map(file => ({
      url: file.path,
      public_id: file.filename
    })) : [];

    const artisan = await Artisan.create({
      user: req.user._id,
      shopName,
      bio,
      craftType,
      location: JSON.parse(location),
      portfolio,
      socialLinks: socialLinks ? JSON.parse(socialLinks) : {},
      bankDetails: bankDetails ? JSON.parse(bankDetails) : {}
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully. We will review and get back to you.',
      artisan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/artisan/profile/:id
// @desc    Get artisan profile
// @access  Public
router.get('/profile/:id', async (req, res) => {
  try {
    const artisan = await Artisan.findById(req.params.id)
      .populate('user', 'name email avatar')
      .lean();

    if (!artisan) {
      return res.status(404).json({
        success: false,
        message: 'Artisan not found'
      });
    }

    if (!artisan.isApproved) {
      return res.status(403).json({
        success: false,
        message: 'Artisan profile is pending approval'
      });
    }

    res.json({
      success: true,
      artisan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/artisan/me
// @desc    Get own artisan profile
// @access  Private (Artisan)
router.get('/me', protect, authorize('artisan', 'admin'), async (req, res) => {
  try {
    const artisan = await Artisan.findOne({ user: req.user._id })
      .populate('user', 'name email avatar phone');

    if (!artisan) {
      return res.status(404).json({
        success: false,
        message: 'Artisan profile not found'
      });
    }

    res.json({
      success: true,
      artisan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/artisan/profile
// @desc    Update artisan profile
// @access  Private (Artisan)
router.put('/profile', protect, authorize('artisan', 'admin'), async (req, res) => {
  try {
    const artisan = await Artisan.findOne({ user: req.user._id });

    if (!artisan) {
      return res.status(404).json({
        success: false,
        message: 'Artisan profile not found'
      });
    }

    const { shopName, bio, location, socialLinks, bankDetails } = req.body;

    if (shopName) artisan.shopName = shopName;
    if (bio) artisan.bio = bio;
    if (location) artisan.location = location;
    if (socialLinks) artisan.socialLinks = socialLinks;
    if (bankDetails) artisan.bankDetails = bankDetails;

    await artisan.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      artisan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/artisan/all
// @desc    Get all approved artisans
// @access  Public
router.get('/all', async (req, res) => {
  try {
    const { craftType, city, page = 1, limit = 12 } = req.query;

    const filter = { isApproved: true, isActive: true };

    if (craftType) filter.craftType = craftType;
    if (city) filter['location.city'] = new RegExp(city, 'i');

    const artisans = await Artisan.find(filter)
      .populate('user', 'name avatar')
      .sort('-rating -totalSales')
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Artisan.countDocuments(filter);

    res.json({
      success: true,
      artisans,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;