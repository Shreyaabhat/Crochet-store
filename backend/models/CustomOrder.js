// backend/models/CustomOrder.js
const mongoose = require('mongoose');

const customOrderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  productType: {
    type: String,
    required: true,
    enum: ['Toy', 'Bag', 'Top', 'Home Décor', 'Accessory', 'Other']
  },
  selectedColors: [{
    type: String,
    required: true
  }],
  size: {
    type: String,
    required: true
  },
  customText: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  referenceImages: [{
    url: String,
    public_id: String
  }],
  estimatedPrice: {
    type: Number,
    default: 0
  },
  finalPrice: {
    type: Number
  },
  status: {
    type: String,
    enum: ['Submitted', 'Under Review', 'Quoted', 'Approved', 'In Progress', 'Completed', 'Rejected'],
    default: 'Submitted'
  },
  adminNotes: {
    type: String
  },
  estimatedDelivery: {
    type: Date
  },
  contactPhone: {
    type: String,
    required: true
  },
  contactEmail: {
    type: String,
    required: true
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('CustomOrder', customOrderSchema);