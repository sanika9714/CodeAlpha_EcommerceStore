const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const jwt = require('jsonwebtoken');


function authMiddleware(req, res, next) {
  
  const token = req.headers.authorization?.split(' ')[1];

  
  if (!token) {
    return res.status(401).json({ message: 'No token. Please login first.' });
  }

  try {
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    req.userId = decoded.id;

   
    next();

  } catch (err) {
    res.status(401).json({ message: 'Invalid or expired token. Please login again.' });
  }
}


router.post('/', authMiddleware, async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    
    if (!products || products.length === 0) {
      return res.status(400).json({ message: 'No products in order' });
    }

    
    const order = await Order.create({
      userId: req.userId,
      products,
      totalAmount,
      status: 'Pending'
    });

    res.status(201).json(order);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.get('/my', authMiddleware, async (req, res) => {
  try {
    
    const orders = await Order.find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
