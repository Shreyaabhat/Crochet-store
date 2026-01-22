import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [notification, setNotification] = useState('');
  const [isInWishlist, setIsInWishlist] = useState(false);

  const fetchProduct = useCallback(async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const checkWishlist = useCallback(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist.some(item => item._id === id));
  }, [id]);

  useEffect(() => {
    fetchProduct();
    checkWishlist();
  }, [fetchProduct, checkWishlist]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  const addToCart = () => {
    if (!product) return;

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item._id === product._id);

    let updatedCart;
    if (existingItem) {
      updatedCart = cart.map(item =>
        item._id === product._id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity }];
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    showNotification(`${quantity} item(s) added to cart!`);
  };

  const toggleWishlist = () => {
    if (!product) return;

    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');

    if (isInWishlist) {
      const updatedWishlist = wishlist.filter(item => item._id !== product._id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
      showNotification('Removed from wishlist');
    } else {
      const updatedWishlist = [...wishlist, product];
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(true);
      showNotification('Added to wishlist!');
    }
  };

  const handleQuantityChange = (change) => {
    if (!product) return;
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">Product not found</div>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {notification && (
        <div className="alert alert-success position-fixed top-0 start-50 translate-middle-x mt-3" style={{ zIndex: 1050 }}>
          {notification}
        </div>
      )}

      <h1 className="mb-3">{product.name}</h1>
      <h2 className="text-primary mb-4">${product.price}</h2>

      <p className="text-muted">{product.description}</p>

      {product.stock > 0 && (
        <div className="mb-3">
          <button className="btn btn-outline-secondary" onClick={() => handleQuantityChange(-1)}>-</button>
          <span className="mx-3">{quantity}</span>
          <button className="btn btn-outline-secondary" onClick={() => handleQuantityChange(1)}>+</button>
        </div>
      )}

      <div className="d-grid gap-2">
        <button className="btn btn-primary" onClick={addToCart} disabled={product.stock === 0}>
          Add to Cart
        </button>
        <button className={`btn ${isInWishlist ? 'btn-danger' : 'btn-outline-danger'}`} onClick={toggleWishlist}>
          {isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </button>
        <Link to="/cart" className="btn btn-outline-secondary">View Cart</Link>
      </div>
    </div>
  );
};

export default ProductDetail;
