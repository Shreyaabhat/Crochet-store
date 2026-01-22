// frontend/src/pages/Home.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Sparkles, Heart, ShoppingBag, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products?limit=8&sort=-createdAt');
      setFeaturedProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Home Décor', icon: '🏠', color: 'from-amber-400 to-orange-500' },
    { name: 'Fashion & Wearables', icon: '👗', color: 'from-pink-400 to-rose-500' },
    { name: 'Accessories', icon: '👜', color: 'from-purple-400 to-indigo-500' },
    { name: 'Gifts & Collectibles', icon: '🎁', color: 'from-green-400 to-emerald-500' },
    { name: 'Seasonal Collections', icon: '🌸', color: 'from-blue-400 to-cyan-500' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <Sparkles size={20} className="text-amber-500" />
                <span className="text-sm font-semibold text-gray-700">100% Handmade</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-amber-600 via-rose-500 to-purple-600 bg-clip-text text-transparent">
                  Crochet Magic,
                </span>
                <br />
                <span className="text-gray-800">One Stitch at a Time</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Discover unique, handcrafted crochet pieces made with love and care. 
                Each creation tells a story, woven with premium yarn and endless passion.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="group px-8 py-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center space-x-2"
                >
                  <ShoppingBag size={20} />
                  <span>Shop Now</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/custom-crochet"
                  className="px-8 py-4 bg-white text-gray-800 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all border-2 border-amber-200"
                >
                  Custom Order
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-300/30 to-rose-300/30 rounded-full blur-3xl"></div>
              <div className="relative text-9xl text-center animate-bounce">
                🧶
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 text-6xl opacity-20 animate-pulse">🌸</div>
        <div className="absolute bottom-10 left-10 text-6xl opacity-20 animate-pulse delay-100">💐</div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full text-white text-2xl mb-4">
                ♻️
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Eco-Friendly</h3>
              <p className="text-gray-600">Sustainable materials and practices for a better planet</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full text-white text-2xl mb-4">
                <Heart className="fill-current" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Made with Love</h3>
              <p className="text-gray-600">Each piece crafted with care and attention to detail</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-full text-white text-2xl mb-4">
                ✨
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">Customizable</h3>
              <p className="text-gray-600">Your vision, our craft. Create something unique</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Explore our handpicked collections</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
                  <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${category.color} rounded-full text-4xl mb-4 group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800 group-hover:text-amber-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">New Arrivals</h2>
              <p className="text-xl text-gray-600">Fresh off the needles</p>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center space-x-2 text-amber-600 font-semibold hover:text-amber-700"
            >
              <span>View All</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin text-6xl">🧶</div>
              <p className="text-gray-600 mt-4">Loading beautiful creations...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.slice(0, 8).map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all">
                    <div className="aspect-square bg-gradient-to-br from-amber-100 to-rose-100 relative overflow-hidden">
                      {product.images && product.images[0] ? (
                        <img
                          src={product.images[0].url}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl">
                          🧶
                        </div>
                      )}
                      {product.isHandmade && (
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-amber-700">
                          Handmade
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 mb-2 group-hover:text-amber-600 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-gray-800">
                          ₹{product.price}
                        </span>
                        {product.averageRating > 0 && (
                          <div className="flex items-center space-x-1">
                            <Star size={16} className="fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-gray-600">{product.averageRating.toFixed(1)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12 md:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-full font-semibold shadow-lg"
            >
              <span>View All Products</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Want Something Unique?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's create your dream crochet piece together. Custom colors, sizes, and designs available!
          </p>
          <Link
            to="/custom-crochet"
            className="inline-flex items-center space-x-2 px-10 py-4 bg-white text-purple-600 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
          >
            <Sparkles size={24} />
            <span>Start Custom Order</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;