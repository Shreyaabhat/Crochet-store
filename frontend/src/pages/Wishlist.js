// frontend/src/pages/Wishlist.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = () => {
    const savedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setWishlist(savedWishlist);
  };

  const removeFromWishlist = (product) => {
    const targetId = product._id || product.id;
    
    // FIX: Keep items where the ID does NOT match the target ID
    const updatedWishlist = wishlist.filter(item => {
      const currentItemId = item._id || item.id;
      return currentItemId !== targetId;
    });

    setWishlist(updatedWishlist);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    showNotification(`${product.name} removed from wishlist`);
  };

  const moveToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const targetId = product._id || product.id;

    // Check if item exists using robust ID check
    const existingItemIndex = cart.findIndex(item => 
      (item._id || item.id) === targetId
    );
    
    let updatedCart;
    if (existingItemIndex !== -1) {
      updatedCart = cart.map((item, index) => 
        index === existingItemIndex 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    removeFromWishlist(product);
    showNotification(`${product.name} moved to cart!`);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(''), 3000);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Heart className="w-24 h-24 text-pink-200 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">Your Wishlist is Empty</h2>
        <Link to="/shop" className="mt-4 px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      {notification && (
        <div className="fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          {notification}
        </div>
      )}
      
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <Heart className="fill-pink-500 text-pink-500" /> My Wishlist
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((product, index) => (
            <div key={index} className="bg-white rounded-xl shadow p-4 flex gap-4">
              <img src={product.image} alt={product.name} className="w-32 h-32 object-cover rounded-lg" />
              
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-purple-600 font-bold">₹{product.price}</p>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <button 
                    onClick={() => moveToCart(product)}
                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition flex justify-center items-center gap-2"
                  >
                    <ShoppingCart size={18} /> Add
                  </button>
                  <button 
                    onClick={() => removeFromWishlist(product)}
                    className="bg-red-100 text-red-600 px-3 rounded-lg hover:bg-red-200"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;