var express = require('express');
var router = express.Router();
const Product = require('../models/Product');
const Response = require('../utils/Response');
const { authenticate, authorize } = require('../middlewares/auth');

// 📦 Lấy danh sách sản phẩm (USER, MOD, ADMIN)
router.get('/', authenticate, authorize(['USER', 'MOD', 'ADMIN']), async (req, res) => {
  try {
    const products = await Product.find();
    return Response(res, 200, true, 'Danh sách sản phẩm', products);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// 📦 Lấy 1 sản phẩm theo ID (USER, MOD, ADMIN)
router.get('/:id', authenticate, authorize(['USER', 'MOD', 'ADMIN']), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return Response(res, 404, false, 'Không tìm thấy sản phẩm');
    return Response(res, 200, true, 'Thông tin sản phẩm', product);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// ➕ Thêm sản phẩm (MOD, ADMIN)
router.post('/', authenticate, authorize(['MOD', 'ADMIN']), async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    return Response(res, 201, true, 'Thêm sản phẩm thành công', newProduct);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// 🛠️ Cập nhật sản phẩm (MOD, ADMIN)
router.put('/:id', authenticate, authorize(['MOD', 'ADMIN']), async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return Response(res, 404, false, 'Không tìm thấy sản phẩm để cập nhật');
    return Response(res, 200, true, 'Cập nhật sản phẩm thành công', updated);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// ❌ Xóa sản phẩm (ADMIN)
router.delete('/:id', authenticate, authorize(['ADMIN']), async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return Response(res, 404, false, 'Không tìm thấy sản phẩm để xóa');
    return Response(res, 200, true, 'Đã xóa sản phẩm thành công');
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

module.exports = router;
