const express = require('express');
const router = express.Router();
const Product = require('../schemas/Product');

// Lấy danh sách sản phẩm (chỉ lấy sản phẩm chưa bị delete)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ isDelete: false });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Lấy chi tiết 1 sản phẩm
router.get('/:id', getProduct, (req, res) => {
  res.json(res.product);
});

// Thêm sản phẩm
router.post('/', async (req, res) => {
  const product = new Product({
    name: req.body.name,
    price: req.body.price
  });
  try {
    const newProduct = await product.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Cập nhật sản phẩm
router.put('/:id', getProduct, async (req, res) => {
  if (req.body.name != null) res.product.name = req.body.name;
  if (req.body.price != null) res.product.price = req.body.price;

  try {
    const updatedProduct = await res.product.save();
    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Xóa mềm sản phẩm (isDelete = true)
router.delete('/:id', getProduct, async (req, res) => {
  try {
    res.product.isDelete = true;
    await res.product.save();
    res.json({ message: 'Product deleted (soft delete)' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware tìm sản phẩm
async function getProduct(req, res, next) {
  let product;
  try {
    product = await Product.findById(req.params.id);
    if (product == null) {
      return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
  res.product = product;
  next();
}

module.exports = router;
