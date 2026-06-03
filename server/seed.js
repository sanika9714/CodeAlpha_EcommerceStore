const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');

const products = [
  {
    name: 'Nike Air Max',
    description: 'Comfortable running shoes with air cushioning',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    category: 'Shoes',
    stock: 15
  },
  {
    name: 'Wireless Headphones',
    description: 'Premium sound quality with noise cancellation',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics',
    stock: 10
  },
  {
    name: 'Leather Backpack',
    description: 'Stylish and spacious backpack for daily use',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    category: 'Bags',
    stock: 20
  },
  {
    name: 'Sunglasses',
    description: 'UV protected polarized sunglasses',
    price: 799,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    category: 'Accessories',
    stock: 25
  },
  {
    name: 'Smart Watch',
    description: 'Track fitness, notifications and more',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'Electronics',
    stock: 8
  },
  {
    name: 'Cotton T-Shirt',
    description: 'Pure cotton comfortable everyday t-shirt',
    price: 499,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    category: 'Clothing',
    stock: 50
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('6 products added successfully!');
    process.exit();
  })
  .catch(err => console.log(err));
  