// backend/models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  artisan: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artisan',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: 2000
  },
  price: {
    type: Number,
    required: [true, 'Product price is required'],
    min: 0
  },
  comparePrice: {
    type: Number,
    min: 0
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    public_id: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  stock: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  sku: {
    type: String,
    unique: true,
    sparse: true
  },
  materials: [{
    type: String,
    trim: true
  }],
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    weight: Number,
    unit: {
      type: String,
      enum: ['cm', 'inch', 'meter'],
      default: 'cm'
    }
  },
  colors: [{
    type: String,
    trim: true
  }],
  customizable: {
    type: Boolean,
    default: false
  },
  customizationNote: {
    type: String,
    maxlength: 500
  },
  craftingTime: {
    type: String,
    default: '3-5 days'
  },
  careInstructions: {
    type: String,
    maxlength: 1000
  },
  isHandmade: {
    type: Boolean,
    default: true
  },
  isEcoFriendly: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }],
  isApproved: {
    type: Boolean,
    default: false
  },
  approvedAt: Date,
  rejectionReason: String,
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  totalSold: {
    type: Number,
    default: 0
  },
  views: {
    type: Number,
    default: 0
  },
  returnPolicy: {
    type: String,
    maxlength: 500
  },
  shippingInfo: {
    weight: Number,
    shippingFee: Number,
    freeShippingThreshold: Number,
    estimatedDelivery: String
  }
}, {
  timestamps: true
});

// Indexes for search and filtering
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ artisan: 1, isApproved: 1, isActive: 1 });
productSchema.index({ category: 1, isApproved: 1, isActive: 1 });
productSchema.index({ rating: -1, numReviews: -1 });
productSchema.index({ createdAt: -1 });

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.comparePrice && this.comparePrice > this.price) {
    return Math.round(((this.comparePrice - this.price) / this.comparePrice) * 100);
  }
  return 0;
});

// Generate SKU before saving if not provided
productSchema.pre('save', function(next) {
  if (!this.sku && this.isNew) {
    this.sku = 'ART-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);