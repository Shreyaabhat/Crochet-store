// frontend/src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-amber-100 via-rose-50 to-amber-50 border-t-4 border-amber-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-4xl">🧶</span>
              <div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-rose-500 bg-clip-text text-transparent">
                  Crochet Haven
                </h3>
                <p className="text-sm text-gray-600">Handmade with Love</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Every piece is carefully handcrafted with premium yarn and endless love. 
              We believe in slow fashion, sustainability, and creating memories that last forever.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="inline-flex items-center">
                <Heart size={16} className="mr-1 text-rose-500 fill-rose-500" />
                Handmade
              </span>
              <span>•</span>
              <span>🌱 Eco-Friendly</span>
              <span>•</span>
              <span>♻️ Sustainable</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/shop" className="text-gray-600 hover:text-amber-600 transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/custom-crochet" className="text-gray-600 hover:text-amber-600 transition-colors">
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link to="/styles" className="text-gray-600 hover:text-amber-600 transition-colors">
                  Crochet Styles
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-600 hover:text-amber-600 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-amber-600 transition-colors">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-600">
                <Mail size={18} className="mr-2 text-amber-600" />
                <a href="mailto:hello@crochethaven.com" className="hover:text-amber-600 transition-colors">
                  hello@crochethaven.com
                </a>
              </li>
              <li className="flex items-center text-gray-600">
                <Phone size={18} className="mr-2 text-amber-600" />
                <a href="tel:+919876543210" className="hover:text-amber-600 transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start text-gray-600">
                <MapPin size={18} className="mr-2 mt-1 text-amber-600 flex-shrink-0" />
                <span>Bhatkal, Karnataka<br />India</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg transform hover:scale-110 transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-600 text-white rounded-full hover:shadow-lg transform hover:scale-110 transition-all"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-200 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Crochet Haven. Made with{' '}
            <Heart size={14} className="inline text-rose-500 fill-rose-500" /> by passionate crocheters.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            All products are 100% handmade. Colors may vary slightly from images.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;