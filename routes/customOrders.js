const express = require('express');
const router = express.Router();
const CustomOrder = require('../models/CustomOrder');
const { protect } = require('../middleware/auth');

router.post('/', protect, async (req, res) => {
  try {
    const customOrder = await CustomOrder.create({
      ...req.body,
      user: req.user._id
    });
    res.status(201).json(customOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const customOrders = await CustomOrder.find({ user: req.user._id }).sort('-createdAt');
    res.json(customOrders);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

