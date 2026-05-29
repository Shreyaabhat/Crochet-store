require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample products for your crochet store
const products = [
  {
    name: 'Cute Amigurumi Bear',
    description: 'Handmade soft crochet teddy bear, perfect for kids and collectors. Made with premium cotton yarn.',
    price: 25.99,
    category: 'amigurumi',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1563396983906-b6a5dcca00f0?w=500',
        alt: 'Brown teddy bear'
      }
    ],
    stock: 15,
    materials: ['Cotton yarn', 'Safety eyes', 'Polyester stuffing'],
    colors: ['Brown', 'Beige'],
    customizable: true,
    featured: true
  },
  {
    name: 'Cozy Blanket',
    description: 'Warm and cozy handmade crochet blanket. Perfect for your couch or bed.',
    price: 89.99,
    category: 'blankets',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500',
        alt: 'Cozy blanket'
      }
    ],
    stock: 8,
    materials: ['Acrylic yarn', 'Wool blend'],
    colors: ['Cream', 'Gray', 'Blue'],
    dimensions: {
      length: 150,
      width: 120,
      unit: 'cm'
    },
    customizable: true,
    featured: true
  },
  {
    name: 'Baby Booties',
    description: 'Adorable handmade baby booties. Soft and comfortable for little feet.',
    price: 15.99,
    category: 'clothing',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500',
        alt: 'Baby booties'
      }
    ],
    stock: 20,
    materials: ['Soft cotton yarn'],
    colors: ['Pink', 'Blue', 'Yellow', 'White'],
    customizable: true,
    featured: false
  },
  {
    name: 'Flower Headband',
    description: 'Beautiful handmade flower headband. Perfect accessory for any outfit.',
    price: 12.99,
    category: 'accessories',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=500',
        alt: 'Flower headband'
      }
    ],
    stock: 30,
    materials: ['Cotton yarn', 'Elastic band'],
    colors: ['Red', 'Pink', 'White', 'Yellow'],
    customizable: true,
    featured: false
  },
  {
    name: 'Coffee Cup Cozy',
    description: 'Keep your coffee warm with this handmade cup cozy. Eco-friendly alternative to cardboard sleeves.',
    price: 8.99,
    category: 'home-decor',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
        alt: 'Coffee cup cozy'
      }
    ],
    stock: 50,
    materials: ['Cotton yarn'],
    colors: ['Brown', 'Cream', 'Green', 'Blue'],
    customizable: false,
    featured: false
  },
  {
    name: 'Octopus Amigurumi',
    description: 'Cute handmade octopus toy. Great for kids and ocean lovers.',
    price: 22.99,
    category: 'amigurumi',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1563396983906-b6a5dcca00f0?w=500',
        alt: 'Octopus toy'
      }
    ],
    stock: 12,
    materials: ['Cotton yarn', 'Safety eyes', 'Polyester stuffing'],
    colors: ['Purple', 'Pink', 'Blue', 'Orange'],
    customizable: true,
    featured: true
  },
  {
    name: 'Crochet Scarf',
    description: 'Warm and stylish handmade scarf. Perfect for cold weather.',
    price: 29.99,
    category: 'clothing',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=500',
        alt: 'Crochet scarf'
      }
    ],
    stock: 18,
    materials: ['Wool yarn'],
    colors: ['Red', 'Navy', 'Gray', 'Burgundy'],
    dimensions: {
      length: 180,
      width: 25,
      unit: 'cm'
    },
    customizable: true,
    featured: false
  },
  {
    name: 'Plant Hanger',
    description: 'Macrame-style plant hanger for your indoor plants. Adds bohemian touch to any room.',
    price: 18.99,
    category: 'home-decor',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=500',
        alt: 'Plant hanger'
      }
    ],
    stock: 25,
    materials: ['Cotton cord'],
    colors: ['Natural', 'White', 'Gray'],
    customizable: false,
    featured: true
  },
  {
    name: 'Beach Bag',
    description: 'Large handmade crochet beach bag. Stylish and practical for summer.',
    price: 35.99,
    category: 'accessories',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500',
        alt: 'Beach bag'
      }
    ],
    stock: 10,
    materials: ['Cotton yarn'],
    colors: ['Natural', 'Striped', 'Blue'],
    customizable: false,
    featured: true
  },
  {
    name: 'Dishcloth Set',
    description: 'Set of 3 eco-friendly handmade dishcloths. Durable and washable.',
    price: 14.99,
    category: 'home-decor',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500',
        alt: 'Dishcloth set'
      }
    ],
    stock: 40,
    materials: ['Cotton yarn'],
    colors: ['Mixed', 'White', 'Green'],
    customizable: false,
    featured: false
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crochet-store', {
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
      'amigurumi': products.filter(p => p.category === 'amigurumi').length,
      'blankets': products.filter(p => p.category === 'blankets').length,
      'clothing': products.filter(p => p.category === 'clothing').length,
      'accessories': products.filter(p => p.category === 'accessories').length,
      'home-decor': products.filter(p => p.category === 'home-decor').length,
      'patterns': products.filter(p => p.category === 'patterns').length,
      'other': products.filter(p => p.category === 'other').length
    };

    console.log('\nProducts per category:');
    console.log('Amigurumi:', categories['amigurumi']);
    console.log('Blankets:', categories['blankets']);
    console.log('Clothing:', categories['clothing']);
    console.log('Accessories:', categories['accessories']);
    console.log('Home Decor:', categories['home-decor']);
    console.log('Patterns:', categories['patterns']);
    console.log('Other:', categories['other']);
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