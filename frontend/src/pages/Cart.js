// frontend/src/pages/Cart.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  
<button
  onClick={() => navigate("/checkout")}
  className="flex items-center gap-2"
>
  Checkout <ArrowRight size={18} />
</button>
  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    // FIX: Simplified check. Compare the passed ID with either _id or id of the item.
    const updatedCart = cart.map(item => {
      // Get the unique identifier for the current item in the loop
      const currentItemId = item._id || item.id;
      
      if (currentItemId === itemId) {
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (itemId) => {
    // FIX: Simplified filter logic
    const updatedCart = cart.filter(item => {
      const currentItemId = item._id || item.id;
      return currentItemId !== itemId;
    });
    
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      setCart([]);
      localStorage.setItem('cart', JSON.stringify([]));
    }
  };
<button
  onClick={clearCart}
  className="flex items-center gap-2 text-red-600"
>
  <Trash2 size={18} />
  Clear Cart
</button>
  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <ShoppingCart className="w-24 h-24 text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-600">Your Cart is Empty</h2>
        <Link to="/shop" className="mt-4 text-purple-600 hover:underline">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => {
              // Determine the ID to pass to functions
              const itemId = item._id || item.id;
              
              return (
                <div key={index} className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-gray-600">₹{item.price}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateQuantity(itemId, item.quantity - 1)}
                      className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                    >-</button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(itemId, item.quantity + 1)}
                      className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300"
                    >+</button>
                  </div>

                  <button 
                    onClick={() => removeItem(itemId)}
                    className="text-red-500 hover:text-red-700 p-2"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Checkout Summary */}
          <div className="bg-white p-6 rounded-lg shadow h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between text-lg font-semibold border-t pt-4">
              <span>Total</span>
              <span>₹{getTotal().toFixed(2)}</span>
            </div>
            <button className="w-full mt-6 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-2">
              Proceed to Checkout <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;