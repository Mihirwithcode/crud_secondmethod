const express = require('express');
const router = express.Router();
const Product = require('../modles/product');

// Edit Product Page
router.get('/edit-product/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render('editProduct', { product });
});

router.get('/add-product', (req, res) => {
  res.render('addProduct');
});

// Show All Products
router.get('/products', async (req, res) => {
  const products = await Product.find({});
  res.render('products', { products });
});

module.exports = router;
