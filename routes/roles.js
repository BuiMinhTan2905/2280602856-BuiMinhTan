var express = require('express');
var router = express.Router();
let roleSchema = require('../schemas/roles');

// -------------------------
// LẤY DANH SÁCH ROLE
// -------------------------
router.get('/', async function (req, res, next) {
  try {
    let roles = await roleSchema.find({ isDeleted: false });
    return Response.success(res, roles, "Lấy danh sách role thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi lấy danh sách role", 500, error.message);
  }
});

// -------------------------
// LẤY ROLE THEO ID
// -------------------------
router.get('/:id', async function (req, res, next) {
  try {
    let role = await roleSchema.findById(req.params.id);
    if (!role) {
      return Response.error(res, "Không tìm thấy role", 404);
    }
    return Response.success(res, role, "Lấy role theo ID thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi lấy role", 404, error.message);
  }
});

// -------------------------
// THÊM ROLE MỚI
// -------------------------
router.post('/', async function (req, res, next) {
  try {
    let newRole = new roleSchema({
      name: req.body.name
    });
    await newRole.save();
    return Response.success(res, newRole, "Thêm role mới thành công", 201);
  } catch (error) {
    return Response.error(res, "Lỗi khi thêm role mới", 500, error.message);
  }
});

module.exports = router;
