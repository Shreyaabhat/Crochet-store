import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, Palette, Ruler, Type, Upload } from 'lucide-react';

const CustomCrochet = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productType: 'Toy',
    selectedColors: [],
    size: '',
    customText: '',
    description: '',
    contactPhone: '',
    contactEmail: user?.email || ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const productTypes = ['Toy', 'Bag', 'Top', 'Home Décor', 'Accessory', 'Other'];
  const availableColors = [
    'Red', 'Blue', 'Green', 'Yellow', 'Pink', 
    'Purple', 'Orange', 'Brown', 'Black', 'White',
    'Beige', 'Gray', 'Mint', 'Lavender', 'Peach'
  ];
  const sizes = ['Small', 'Medium', 'Large', 'Extra Large', 'Custom'];

  const handleColorToggle = (color) => {
    setFormData(prev => ({
      ...prev,
      selectedColors: prev.selectedColors.includes(color)
        ? prev.selectedColors.filter(c => c !== color)
        : [...prev.selectedColors, color]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Please login to submit a custom order');
      navigate('/login');
      return;
    }

    if (formData.selectedColors.length === 0) {
      alert('Please select at least one color');
      return;
    }

    setLoading(true);
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      
      await axios.post('http://localhost:5000/api/custom-orders', formData, config);
      setSuccess(true);
      
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } catch (error) {
      console.error('Error submitting custom order:', error);
      alert('Failed to submit custom order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 flex items-center justify-center py-20">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Order Submitted!</h2>
          <p className="text-gray-600 mb-6">
            We've received your custom order request. We'll review it and get back to you within 24-48 hours with a quote and timeline.
          </p>
          <div className="text-sm text-gray-500">
            Redirecting to your profile...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">✨</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Custom Crochet Builder
          </h1>
          <p className="text-xl text-gray-600">
            Your vision, our craft. Create something unique!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Product Type */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Sparkles className="text-amber-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">What would you like?</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {productTypes.map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({...formData, productType: type})}
                  className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.productType === type
                      ? 'border-amber-500 bg-amber-50 text-amber-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Palette className="text-rose-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">Choose Your Colors</h2>
            </div>
            
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {availableColors.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleColorToggle(color)}
                  className={`p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                    formData.selectedColors.includes(color)
                      ? 'border-rose-500 bg-rose-50 text-rose-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
            
            {formData.selectedColors.length > 0 && (
              <div className="mt-4 p-3 bg-rose-50 rounded-lg">
                <p className="text-sm text-rose-700">
                  Selected: {formData.selectedColors.join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Size */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Ruler className="text-purple-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">Select Size</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {sizes.map(size => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setFormData({...formData, size})}
                  className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                    formData.size === size
                      ? 'border-purple-500 bg-purple-50 text-purple-700'
                      : 'border-gray-300 hover:border-gray-400 text-gray-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Text */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Type className="text-blue-600" size={28} />
              <h2 className="text-2xl font-bold text-gray-800">Add Custom Text (Optional)</h2>
            </div>
            
            <input
              type="text"
              value={formData.customText}
              onChange={(e) => setFormData({...formData, customText: e.target.value})}
              placeholder="e.g., Name, initials, special message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Describe Your Vision</h2>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows="5"
              placeholder="Tell us about your dream crochet piece. Be as detailed as possible - colors, style, purpose, inspiration..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={loading}
              className="px-12 py-4 bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Custom Order Request'}
            </button>
            <p className="text-sm text-gray-600 mt-4">
              We'll review your request and contact you within 24-48 hours
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomCrochet;