const User = require('../models/User');
const Product = require('../models/Product');

// Cart items stored in memory
const carts = new Map();

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const cart = carts.get(userId) || [];
    
    // Populate product details
    const cartWithDetails = await Promise.all(
      cart.map(async (item) => {
        const product = await Product.findById(item.productId);
        return {
          ...item,
          product: product || null
        };
      })
    );

    res.json(cartWithDetails);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity, customization } = req.body;
    const userId = req.user._id.toString();

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Not enough stock available' });
    }

    // Get or create cart
    let cart = carts.get(userId) || [];

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(
      item => item.productId === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart[existingItemIndex].quantity += quantity;
      if (customization) {
        cart[existingItemIndex].customization = customization;
      }
    } else {
      // Add new item
      cart.push({
        productId,
        quantity,
        customization: customization || {},
        addedAt: new Date()
      });
    }

    carts.set(userId, cart);
    res.json({ message: 'Item added to cart', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update cart item
// @route   PUT /api/cart/:productId
// @access  Private
exports.updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity, customization } = req.body;
    const userId = req.user._id.toString();

    let cart = carts.get(userId) || [];
    const itemIndex = cart.findIndex(item => item.productId === productId);

    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    // Verify stock
    const product = await Product.findById(productId);
    if (product.stock < quantity) {
      return res.status(400).json({ message: 'Not enough stock available' });
    }

    cart[itemIndex].quantity = quantity;
    if (customization) {
      cart[itemIndex].customization = customization;
    }

    carts.set(userId, cart);
    res.json({ message: 'Cart updated', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Private
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user._id.toString();

    let cart = carts.get(userId) || [];
    cart = cart.filter(item => item.productId !== productId);

    carts.set(userId, cart);
    res.json({ message: 'Item removed from cart', cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    carts.delete(userId);
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};