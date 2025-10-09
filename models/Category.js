var express = require('express');
var router = express.Router();
const categories = require('../schemas/categories');
const auth = require('../middlewares/auth');

// -------------------------
// LẤY DANH SÁCH DANH MỤC
// -------------------------
router.get('/', auth.authorize(['USER', 'MOD', 'ADMIN']), async function (req, res) {
  try {
    const all = await categories.find({ isDeleted: false });
    return Response.success(res, all, "Lấy danh sách danh mục thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi lấy danh sách danh mục", 500, err.message);
  }
});

// -------------------------
// LẤY DANH MỤC THEO ID
// -------------------------
router.get('/:id', auth.authorize(['USER', 'MOD', 'ADMIN']), async function (req, res) {
  try {
    const category = await categories.findById(req.params.id);
    if (!category || category.isDeleted)
      return Response.error(res, "Không tìm thấy danh mục", 404);
    return Response.success(res, category, "Lấy danh mục thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi lấy danh mục", 500, err.message);
  }
});

// -------------------------
// TẠO DANH MỤC (MOD, ADMIN)
// -------------------------
router.post('/', auth.authorize(['MOD', 'ADMIN']), async function (req, res) {
  try {
    const newCategory = new categories({
      name: req.body.name,
      description: req.body.description
    });
    await newCategory.save();
    return Response.success(res, newCategory, "Tạo danh mục thành công", 201);
  } catch (err) {
    return Response.error(res, "Lỗi khi tạo danh mục", 500, err.message);
  }
});

// -------------------------
// CẬP NHẬT DANH MỤC (MOD, ADMIN)
// -------------------------
router.put('/:id', auth.authorize(['MOD', 'ADMIN']), async function (req, res) {
  try {
    const category = await categories.findById(req.params.id);
    if (!category || category.isDeleted)
      return Response.error(res, "Không tìm thấy danh mục để cập nhật", 404);

    category.name = req.body.name || category.name;
    category.description = req.body.description || category.description;
    await category.save();

    return Response.success(res, category, "Cập nhật danh mục thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi cập nhật danh mục", 500, err.message);
  }
});

// -------------------------
// XÓA DANH MỤC (ADMIN)
// -------------------------
router.delete('/:id', auth.authorize(['ADMIN']), async function (req, res) {
  try {
    const category = await categories.findById(req.params.id);
    if (!category || category.isDeleted)
      return Response.error(res, "Không tìm thấy danh mục để xóa", 404);

    category.isDeleted = true;
    await category.save();
    return Response.success(res, null, "Xóa danh mục thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi xóa danh mục", 500, err.message);
  }
});

module.exports = router;
