// backend/controllers/artisanController.js
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');
const Order = require('../models/Order');
const { uploadToCloudinary } = require('../config/cloudinary');

// Apply as artisan
exports.applyAsArtisan = async (req, res) => {
  try {
    const { businessName, craftType, bio, address, phoneNumber } = req.body;
    
    // Check if user already has artisan profile
    const existingArtisan = await Artisan.findOne({ userId: req.user.id });
    if (existingArtisan) {
      return res.status(400).json({ 
        success: false, 
        message: 'Artisan profile already exists' 
      });
    }

    let profileImage = '';
    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'artisan-profiles');
      profileImage = result.secure_url;
    }

    const artisan = await Artisan.create({
      userId: req.user.id,
      businessName,
      craftType,
      bio,
      address,
      phoneNumber,
      profileImage,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      artisan
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get artisan profile
exports.getArtisanProfile = async (req, res) => {
  try {
    const artisan = await Artisan.findOne({ userId: req.user.id })
      .populate('userId', 'name email');

    if (!artisan) {
      return res.status(404).json({ 
        success: false, 
        message: 'Artisan profile not found' 
      });
    }

    res.json({ success: true, artisan });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Update artisan profile
exports.updateArtisanProfile = async (req, res) => {
  try {
    const updates = req.body;
    
    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'artisan-profiles');
      updates.profileImage = result.secure_url;
    }

    const artisan = await Artisan.findOneAndUpdate(
      { userId: req.user.id },
      updates,
      { new: true, runValidators: true }
    );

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
};

// Get all artisans (public)
exports.getAllArtisans = async (req, res) => {
  try {
    const { search, craftType, page = 1, limit = 12 } = req.query;
    
    const query = { status: 'approved' };
    
    if (search) {
      query.$or = [
        { businessName: { $regex: search, $options: 'i' } },
        { craftType: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (craftType) {
      query.craftType = craftType;
    }

    const artisans = await Artisan.find(query)
      .populate('userId', 'name')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ rating: -1 });

    const count = await Artisan.countDocuments(query);

    res.json({
      success: true,
      artisans,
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

// Get artisan by ID
exports.getArtisanById = async (req, res) => {
  try {
    const artisan = await Artisan.findById(req.params.id)
      .populate('userId', 'name email');

    if (!artisan) {
      return res.status(404).json({ 
        success: false, 
        message: 'Artisan not found' 
      });
    }

    // Get artisan's products
    const products = await Product.find({ 
      artisanId: artisan._id,
      status: 'active'
    }).limit(8);

    res.json({ 
      success: true, 
      artisan, 
      products 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get artisan dashboard stats
exports.getArtisanStats = async (req, res) => {
  try {
    const artisan = await Artisan.findOne({ userId: req.user.id });
    
    if (!artisan) {
      return res.status(404).json({ 
        success: false, 
        message: 'Artisan profile not found' 
      });
    }

    const totalProducts = await Product.countDocuments({ 
      artisanId: artisan._id 
    });
    
    const activeProducts = await Product.countDocuments({ 
      artisanId: artisan._id,
      status: 'active'
    });

    const orders = await Order.find({ 
      'items.artisanId': artisan._id 
    });

    const totalOrders = orders.length;
    const totalEarnings = orders.reduce((sum, order) => {
      const artisanItems = order.items.filter(
        item => item.artisanId.toString() === artisan._id.toString()
      );
      return sum + artisanItems.reduce((itemSum, item) => 
        itemSum + (item.price * item.quantity), 0
      );
    }, 0);

    res.json({
      success: true,
      stats: {
        totalProducts,
        activeProducts,
        totalOrders,
        totalEarnings,
        rating: artisan.rating,
        totalReviews: artisan.totalReviews
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};