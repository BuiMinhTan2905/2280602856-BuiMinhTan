var express = require('express');
var router = express.Router();
const Category = require('../models/Category');
const Response = require('../utils/Response');
const { authenticate, authorize } = require('../middlewares/auth');

// 📂 Lấy danh sách danh mục (USER, MOD, ADMIN)
router.get('/', authenticate, authorize(['USER', 'MOD', 'ADMIN']), async (req, res) => {
  try {
    const categories = await Category.find();
    return Response(res, 200, true, 'Danh sách danh mục', categories);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// 📂 Lấy 1 danh mục theo ID (USER, MOD, ADMIN)
router.get('/:id', authenticate, authorize(['USER', 'MOD', 'ADMIN']), async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return Response(res, 404, false, 'Không tìm thấy danh mục');
    return Response(res, 200, true, 'Thông tin danh mục', category);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// ➕ Thêm danh mục (MOD, ADMIN)
router.post('/', authenticate, authorize(['MOD', 'ADMIN']), async (req, res) => {
  try {
    const newCategory = new Category(req.body);
    await newCategory.save();
    return Response(res, 201, true, 'Thêm danh mục thành công', newCategory);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// 🛠️ Cập nhật danh mục (MOD, ADMIN)
router.put('/:id', authenticate, authorize(['MOD', 'ADMIN']), async (req, res) => {
  try {
    const updated = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return Response(res, 404, false, 'Không tìm thấy danh mục để cập nhật');
    return Response(res, 200, true, 'Cập nhật danh mục thành công', updated);
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

// ❌ Xóa danh mục (ADMIN)
router.delete('/:id', authenticate, authorize(['ADMIN']), async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return Response(res, 404, false, 'Không tìm thấy danh mục để xóa');
    return Response(res, 200, true, 'Đã xóa danh mục thành công');
  } catch (err) {
    return Response(res, 500, false, 'Lỗi server', err.message);
  }
});

module.exports = router;
