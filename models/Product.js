var express = require('express');
var router = express.Router();
const products = require('../schemas/products');
const auth = require('../middlewares/auth');

// -------------------------
// LẤY DANH SÁCH SẢN PHẨM
// -------------------------
router.get('/', auth.authorize(['USER', 'MOD', 'ADMIN']), async function (req, res) {
  try {
    const all = await products.find({ isDeleted: false });
    return Response.success(res, all, "Lấy danh sách sản phẩm thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi lấy danh sách sản phẩm", 500, err.message);
  }
});

// -------------------------
// LẤY CHI TIẾT SẢN PHẨM
// -------------------------
router.get('/:id', auth.authorize(['USER', 'MOD', 'ADMIN']), async function (req, res) {
  try {
    const product = await products.findById(req.params.id);
    if (!product || product.isDeleted)
      return Response.error(res, "Không tìm thấy sản phẩm", 404);
    return Response.success(res, product, "Lấy thông tin sản phẩm thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi lấy chi tiết sản phẩm", 500, err.message);
  }
});

// -------------------------
// TẠO SẢN PHẨM (MOD, ADMIN)
// -------------------------
router.post('/', auth.authorize(['MOD', 'ADMIN']), async function (req, res) {
  try {
    const newProduct = new products({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
    });
    await newProduct.save();
    return Response.success(res, newProduct, "Tạo sản phẩm thành công", 201);
  } catch (err) {
    return Response.error(res, "Lỗi khi tạo sản phẩm", 500, err.message);
  }
});

// -------------------------
// CẬP NHẬT SẢN PHẨM (MOD, ADMIN)
// -------------------------
router.put('/:id', auth.authorize(['MOD', 'ADMIN']), async function (req, res) {
  try {
    const product = await products.findById(req.params.id);
    if (!product || product.isDeleted)
      return Response.error(res, "Không tìm thấy sản phẩm để cập nhật", 404);

    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;
    product.description = req.body.description || product.description;
    await product.save();

    return Response.success(res, product, "Cập nhật sản phẩm thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi cập nhật sản phẩm", 500, err.message);
  }
});

// -------------------------
// XÓA SẢN PHẨM (ADMIN)
// -------------------------
router.delete('/:id', auth.authorize(['ADMIN']), async function (req, res) {
  try {
    const product = await products.findById(req.params.id);
    if (!product || product.isDeleted)
      return Response.error(res, "Không tìm thấy sản phẩm để xóa", 404);

    product.isDeleted = true;
    await product.save();
    return Response.success(res, null, "Xóa sản phẩm thành công");
  } catch (err) {
    return Response.error(res, "Lỗi khi xóa sản phẩm", 500, err.message);
  }
});

module.exports = router;
