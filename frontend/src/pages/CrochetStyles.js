import React from 'react';

const CrochetStyles = () => {
  const styles = [
    { name: 'Amigurumi', description: 'Adorable 3D stuffed toys and figures', icon: '🧸' },
    { name: 'Tunisian', description: 'A hybrid of crochet and knitting techniques', icon: '🧵' },
    { name: 'Filet', description: 'Delicate lace-like patterns', icon: '🕸️' },
    { name: 'Granny Square', description: 'Classic colorful square patterns', icon: '🟦' },
    { name: 'Irish Crochet', description: 'Elegant floral lace designs', icon: '🌸' },
    { name: '3D Crochet', description: 'Dimensional textured designs', icon: '📦' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Crochet Styles</h1>
          <p className="text-xl text-gray-600">Explore the art and techniques behind our creations</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {styles.map((style, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-6xl mb-4">{style.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{style.name}</h3>
              <p className="text-gray-600">{style.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrochetStyles;


