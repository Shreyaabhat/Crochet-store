// backend/routes/product.js
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');
const { uploadProduct } = require('../middleware/upload');

// @route   GET /api/products
// @desc    Get all products with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      category,
      artisan,
      minPrice,
      maxPrice,
      craftType,
      search,
      sort = '-createdAt',
      page = 1,
      limit = 12
    } = req.query;

    const filter = { isApproved: true, isActive: true };

    if (category) filter.category = category;
    if (artisan) filter.artisan = artisan;
    if (craftType) {
      // Find artisans with this craft type
      const Artisan = require('../models/Artisan');
      const artisans = await Artisan.find({ craftType, isApproved: true });
      filter.artisan = { $in: artisans.map(a => a._id) };
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const products = await Product.find(filter)
      .populate('artisan', 'shopName craftType rating')
      .populate('category', 'name slug')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(filter);

    res.json({
      success: true,
      products,
      page: Number(page),
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   POST /api/products
// @desc    Create product (Artisan)
// @access  Private/Artisan
router.post('/', protect, authorize('artisan', 'admin'), uploadProduct.array('images', 5), async (req, res) => {
  try {
    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findOne({ user: req.user._id });

    if (!artisan || !artisan.isApproved) {
      return res.status(403).json({
        success: false,
        message: 'You must be an approved artisan to add products'
      });
    }

    const images = req.files ? req.files.map((file, index) => ({
      url: file.path,
      public_id: file.filename,
      isPrimary: index === 0
    })) : [];

    const productData = {
      ...req.body,
      artisan: artisan._id,
      images,
      materials: req.body.materials ? JSON.parse(req.body.materials) : [],
      colors: req.body.colors ? JSON.parse(req.body.colors) : [],
      tags: req.body.tags ? JSON.parse(req.body.tags) : []
    };

    const product = await Product.create(productData);

    res.status(201).json({
      success: true,
      message: 'Product created. Awaiting admin approval.',
      product
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('artisan')
      .populate({
        path: 'artisan',
        populate: { path: 'user', select: 'name avatar' }
      })
      .populate('category', 'name slug');

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Increment views
    product.views += 1;
    await product.save();

    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private/Artisan
router.put('/:id', protect, authorize('artisan', 'admin'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findOne({ user: req.user._id });

    if (product.artisan.toString() !== artisan._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    Object.assign(product, req.body);
    await product.save();

    res.json({ success: true, message: 'Product updated', product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private/Artisan
router.delete('/:id', protect, authorize('artisan', 'admin'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const Artisan = require('../models/Artisan');
    const artisan = await Artisan.findOne({ user: req.user._id });

    if (product.artisan.toString() !== artisan._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await product.deleteOne();

    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
