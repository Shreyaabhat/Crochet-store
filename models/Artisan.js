const mongoose = require('mongoose');

const artisanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  shopName: {
    type: String,
    required: [true, 'Please provide a shop name'],
    trim: true
  },
  bio: {
    type: String,
    required: [true, 'Please provide a bio'],
    maxlength: 1000
  },
  craftType: {
    type: String,
    required: [true, 'Please specify your craft type'],
    enum: [
      'Pottery',
      'Weaving',
      'Jewelry',
      'Woodwork',
      'Metalwork',
      'Textiles',
      'Painting',
      'Sculpture',
      'Leather',
      'Glass',
      'Paper Craft',
      'Other'
    ]
  },
  location: {
    city: { type: String, required: true },
    state: { type: String, required: true },
    country: { type: String, default: 'India' },
    pincode: String
  },
  portfolio: [{
    url: String,
    public_id: String,
    caption: String
  }],
  socialLinks: {
    instagram: String,
    facebook: String,
    website: String
  },
  bankDetails: {
    accountHolderName: String,
    accountNumber: String,
    ifscCode: String,
    bankName: String,
    upiId: String
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  approvedAt: Date,
  rejectionReason: String,
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  totalSales: {
    type: Number,
    default: 0
  },
  totalRevenue: {
    type: Number,
    default: 0
  },
  commission: {
    type: Number,
    default: 10 // Platform commission percentage
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for search
artisanSchema.index({ shopName: 'text', bio: 'text', craftType: 'text' });

module.exports = mongoose.model('Artisan', artisanSchema);