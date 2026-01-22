const mongoose = require('mongoose');
const Product = require('../models/Product'); // Adjust path as needed
const products = require('../seedProducts');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/crochet-store', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert new products
    await Product.insertMany(products);
    console.log(`Successfully seeded ${products.length} products!`);

    // Display category counts
    const categories = {
      'home-decor': products.filter(p => p.category === 'home-decor').length,
      'fashion': products.filter(p => p.category === 'fashion').length,
      'accessories': products.filter(p => p.category === 'accessories').length,
      'gifts': products.filter(p => p.category === 'gifts').length,
      'seasonal': products.filter(p => p.category === 'seasonal').length,
      'custom': products.filter(p => p.category === 'custom').length
    };

    console.log('\nProducts per category:');
    console.log('Home Decor:', categories['home-decor']);
    console.log('Fashion:', categories['fashion']);
    console.log('Accessories:', categories['accessories']);
    console.log('Gifts:', categories['gifts']);
    console.log('Seasonal:', categories['seasonal']);
    console.log('Custom Crochet:', categories['custom']);
    console.log('\nTotal:', Object.values(categories).reduce((a, b) => a + b, 0));

    mongoose.connection.close();
    console.log('\nDatabase connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();