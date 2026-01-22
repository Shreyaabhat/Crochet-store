// frontend/src/components/Navbar.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Menu, X, LogOut, Package, Home, Store, Mail } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [user, setUser] = useState(null);

  // Update counts when location changes
  useEffect(() => {
    updateCounts();
    checkUser();
    
    // Listen for storage changes from other tabs
    window.addEventListener('storage', updateCounts);
    return () => window.removeEventListener('storage', updateCounts);
  }, [location]);

  const updateCounts = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setCartCount(cart.length);
    setWishlistCount(wishlist.length);
  };

  const checkUser = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        setUser(null);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    navigate('/');
  };

  const isAdmin = user && user.role === 'admin';

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="text-3xl group-hover:rotate-12 transition-transform">🧶</div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Crochet Haven
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link to="/shop" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <Store size={18} />
              <span>Shop</span>
            </Link>
            <Link to="/custom-crochet" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Custom Order
            </Link>
            <Link to="/styles" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Styles
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Blog
            </Link>
            <Link to="/about" className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition-colors">
              <Mail size={18} />
              <span>Contact</span>
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-gray-700 hover:text-pink-600 transition-colors">
              <Heart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            
            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-700 hover:text-purple-600 transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-2 rounded-lg hover:bg-purple-50 transition-colors">
                  <User size={22} className="text-gray-700" />
                  <span className="hidden lg:block text-sm font-medium text-gray-700">
                    {user.name}
                  </span>
                </button>
                
                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/profile" className="block px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 rounded-t-lg">
                    My Profile
                  </Link>
                  <Link to="/orders" className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-purple-50">
                    <Package size={16} className="mr-2" />
                    My Orders
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="block px-4 py-3 text-sm text-purple-600 hover:bg-purple-50 font-semibold">
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-b-lg"
                  >
                    <LogOut size={16} className="mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="p-2 text-gray-700 hover:text-purple-600 transition-colors"
              >
                <User size={22} />
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-3 space-y-3">
            <Link to="/" className="flex items-center gap-2 py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <Home size={18} />
              <span>Home</span>
            </Link>
            <Link to="/shop" className="flex items-center gap-2 py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <Store size={18} />
              <span>Shop</span>
            </Link>
            <Link to="/custom-crochet" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              Custom Order
            </Link>
            <Link to="/styles" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              Crochet Styles
            </Link>
            <Link to="/blog" className="block py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              Blog
            </Link>
            <Link to="/about" className="flex items-center gap-2 py-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
              <Mail size={18} />
              <span>Contact</span>
            </Link>
            <div className="flex gap-4 pt-2 border-t">
              <Link to="/cart" className="flex items-center gap-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                <ShoppingCart size={20} />
                <span>Cart ({cartCount})</span>
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                <Heart size={20} />
                <span>Wishlist ({wishlistCount})</span>
              </Link>
              {!user && (
                <Link to="/login" className="flex items-center gap-2 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                  <User size={20} />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;