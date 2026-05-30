require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const Product  = require('../models/Product');
const User     = require('../models/User');
const connectDB = require('../config/db');

const products = [
  // Electronics
  { name: 'Sony WH-1000XM5 Noise Cancelling Headphones', price: 299.99, oldPrice: 349.99, discount: 14, category: 'electronics', brand: 'Sony', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', stock: 45, rating: 4.8, ratingCount: 2341, isFeatured: true, description: 'Industry-leading noise cancellation with 30hr battery life and crystal-clear call quality.' },
  { name: 'Apple AirPods Pro 2nd Generation', price: 189.99, oldPrice: 249.99, discount: 24, category: 'electronics', brand: 'Apple', img: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400&q=80', stock: 80, rating: 4.9, ratingCount: 5678, isFeatured: true, description: 'Active Noise Cancellation for immersive sound. Transparency mode for hearing the world around you.' },
  { name: 'Bose QuietComfort 45 Wireless Headphones', price: 229.99, oldPrice: 329.99, discount: 30, category: 'electronics', brand: 'Bose', img: 'https://images.unsplash.com/photo-1546435770-a3e736c7e0cd?w=400&q=80', stock: 30, rating: 4.7, ratingCount: 1890, isFeatured: false, description: 'Legendary Bose noise cancellation with 24-hour battery and TriPort acoustic architecture.' },
  { name: 'JBL Charge 5 Portable Waterproof Speaker', price: 149.99, oldPrice: 179.99, discount: 17, category: 'electronics', brand: 'JBL', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80', stock: 55, rating: 4.6, ratingCount: 3120, isFeatured: false, description: 'IP67 waterproof and dustproof. 20-hour playtime. Built-in powerbank.' },

  // Mobiles
  { name: 'iPhone 15 Pro Max 256GB Natural Titanium', price: 1199.99, oldPrice: 1299.99, discount: 8, category: 'mobiles', brand: 'Apple', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', stock: 25, rating: 4.9, ratingCount: 8921, isFeatured: true, description: 'Titanium design with A17 Pro chip, 48MP camera system and USB 3 speeds.' },
  { name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black', price: 1099.99, oldPrice: 1299.99, discount: 15, category: 'mobiles', brand: 'Samsung', img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80', stock: 20, rating: 4.8, ratingCount: 6743, isFeatured: true, description: '200MP camera, built-in S Pen, and Galaxy AI features for the ultimate smartphone.' },
  { name: 'Google Pixel 8 Pro 128GB Bay', price: 799.99, oldPrice: 999.99, discount: 20, category: 'mobiles', brand: 'Google', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80', stock: 35, rating: 4.6, ratingCount: 3210, isFeatured: false, description: 'Google AI features, 50MP camera with 5x optical zoom and 7 years of OS updates.' },
  { name: 'OnePlus 12 256GB Silky Black', price: 699.99, oldPrice: 799.99, discount: 13, category: 'mobiles', brand: 'OnePlus', img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80', stock: 40, rating: 4.5, ratingCount: 2100, isFeatured: false, description: 'Snapdragon 8 Gen 3, 100W fast charging, and Hasselblad camera system.' },

  // Cameras
  { name: 'Canon EOS R5 Mirrorless Camera Body', price: 3299.99, oldPrice: 3899.99, discount: 15, category: 'cameras', brand: 'Canon', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80', stock: 8, rating: 4.9, ratingCount: 1245, isFeatured: true, description: '45MP full-frame sensor, 8K RAW video, and in-body image stabilization up to 8 stops.' },
  { name: 'Sony Alpha A7 IV Full Frame Mirrorless', price: 2499.99, oldPrice: 2799.99, discount: 11, category: 'cameras', brand: 'Sony', img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80', stock: 12, rating: 4.8, ratingCount: 987, isFeatured: false, description: '33MP BSI CMOS sensor with real-time tracking and 4K 60p video recording.' },
  { name: 'Fujifilm X-T5 40MP APS-C Mirrorless', price: 1699.99, oldPrice: 1999.99, discount: 15, category: 'cameras', brand: 'Fujifilm', img: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=400&q=80', stock: 15, rating: 4.7, ratingCount: 654, isFeatured: false, description: '40.2MP sensor, 7-stop IBIS, and classic Fujifilm film simulations.' },

  // Laptops
  { name: 'MacBook Air M3 15" 16GB/512GB Midnight', price: 1299.99, oldPrice: 1499.99, discount: 13, category: 'laptops', brand: 'Apple', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80', stock: 18, rating: 4.9, ratingCount: 4521, isFeatured: true, description: 'M3 chip for up to 18-hour battery, fanless design, and stunning Liquid Retina display.' },
  { name: 'Dell XPS 15 Intel Core i9 32GB RTX 4060', price: 1899.99, oldPrice: 2199.99, discount: 14, category: 'laptops', brand: 'Dell', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80', stock: 10, rating: 4.7, ratingCount: 2109, isFeatured: false, description: 'OLED display, RTX 4060 graphics, and 13th Gen Intel Core for pro-level performance.' },
  { name: 'ASUS ROG Zephyrus G14 Ryzen 9 RX 7900S', price: 1599.99, oldPrice: 1899.99, discount: 16, category: 'laptops', brand: 'ASUS', img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80', stock: 14, rating: 4.6, ratingCount: 1876, isFeatured: false, description: 'Compact gaming powerhouse with ROG Nebula OLED display and MUX Switch.' },

  // Watches
  { name: 'Apple Watch Series 9 GPS 45mm Starlight', price: 399.99, oldPrice: 429.99, discount: 7, category: 'watches', brand: 'Apple', img: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&q=80', stock: 60, rating: 4.8, ratingCount: 9876, isFeatured: true, description: 'Double tap gesture, S9 chip, and carbon neutral product with 18-hour battery.' },
  { name: 'Samsung Galaxy Watch 6 Classic 47mm Black', price: 349.99, oldPrice: 429.99, discount: 18, category: 'watches', brand: 'Samsung', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', stock: 45, rating: 4.6, ratingCount: 3421, isFeatured: false, description: 'Iconic rotating bezel, body composition analysis, and sleep coaching.' },
  { name: 'Garmin Fenix 7X Solar Titanium', price: 699.99, oldPrice: 849.99, discount: 18, category: 'watches', brand: 'Garmin', img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80', stock: 22, rating: 4.8, ratingCount: 2100, isFeatured: false, description: 'Solar charging, multi-band GPS, and advanced training metrics for athletes.' },

  // Home
  { name: 'Modern Minimalist Sofa 3-Seater Beige', price: 599.99, oldPrice: 799.99, discount: 25, category: 'home', brand: 'HomeLux', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80', stock: 7, rating: 4.5, ratingCount: 876, isFeatured: false, description: 'Scandinavian-inspired design with premium fabric upholstery and solid wood legs.' },
  { name: 'Luxury Ergonomic Office Chair Mesh Back', price: 349.99, oldPrice: 499.99, discount: 30, category: 'home', brand: 'ErgoMax', img: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&q=80', stock: 18, rating: 4.7, ratingCount: 2134, isFeatured: false, description: 'Lumbar support, adjustable armrests, and breathable mesh for all-day comfort.' },
  { name: 'Dyson V15 Detect Absolute Cordless Vacuum', price: 699.99, oldPrice: 849.99, discount: 18, category: 'home', brand: 'Dyson', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', stock: 20, rating: 4.8, ratingCount: 3210, isFeatured: false, description: 'Laser reveals invisible dust. Piezo sensor counts particles and auto-adjusts suction.' },

  // Clothing
  { name: 'Premium Cotton Blend Hoodie Olive Green', price: 49.99, oldPrice: 79.99, discount: 38, category: 'clothing', brand: 'UrbanWear', img: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80', stock: 120, rating: 4.6, ratingCount: 4321, isFeatured: false, description: '80% organic cotton, 20% recycled polyester. Brushed fleece interior for warmth.' },
  { name: 'Classic Leather Jacket Bomber Style Black', price: 129.99, oldPrice: 199.99, discount: 35, category: 'clothing', brand: 'LeatherCo', img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80', stock: 35, rating: 4.7, ratingCount: 1654, isFeatured: false, description: 'Genuine leather with quilted lining, two chest pockets and ribbed cuffs.' },
  { name: 'Nike Air Max 270 Triple White', price: 89.99, oldPrice: 129.99, discount: 31, category: 'shoes', brand: 'Nike', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80', stock: 90, rating: 4.5, ratingCount: 6540, isFeatured: false, description: 'Max Air unit in the heel for all-day cushioning with an eye-catching silhouette.' },
];

const seedDB = async () => {
  await connectDB();

  console.log('🌱 Seeding database...');

  // Clear existing data
  await Product.deleteMany({});
  await User.deleteMany({});

  // Insert products
  const createdProducts = await Product.insertMany(products);
  console.log(`✅ ${createdProducts.length} products seeded`);

  // Create admin user
  const admin = await User.create({
    name:     'Admin User',
    email:    'admin@shophub.com',
    password: 'admin123456',
    role:     'admin',
  });

  // Create test user
  const testUser = await User.create({
    name:     'Test User',
    email:    'user@shophub.com',
    password: 'user123456',
    role:     'user',
  });

  console.log('✅ Users created:');
  console.log(`   Admin: admin@shophub.com / admin123456`);
  console.log(`   User:  user@shophub.com  / user123456`);
  console.log('\n🎉 Database seeded successfully!');
  process.exit(0);
};

seedDB().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
