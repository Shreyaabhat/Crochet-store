import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="text-8xl mb-6">🧶</div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Our Story</h1>
          <p className="text-xl text-gray-600">Handmade with Love, One Stitch at a Time</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to Crochet Haven!</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Every piece in our collection is born from passion, patience, and the gentle rhythm of crochet hooks dancing through premium yarn. We believe in the magic of handmade—each stitch carrying a piece of our heart.
            </p>
            <p>
              What started as a hobby has blossomed into a journey of creating beautiful, sustainable pieces that bring joy to homes and hearts. We're not just making products; we're weaving memories, one loop at a time.
            </p>
            <p>
              Our commitment to quality, sustainability, and personalization sets us apart. We use eco-friendly materials, offer custom designs, and pour endless love into every creation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6">
            <Heart className="text-amber-600 mb-3" size={40} />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Made with Love</h3>
            <p className="text-gray-700">Every piece is crafted with care, attention to detail, and endless passion.</p>
          </div>
          <div className="bg-gradient-to-br from-rose-100 to-pink-100 rounded-2xl p-6">
            <Sparkles className="text-rose-600 mb-3" size={40} />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Eco-Friendly</h3>
            <p className="text-gray-700">Sustainable materials and practices for a better planet and future.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

