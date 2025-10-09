var express = require('express');
var router = express.Router();
let users = require('../schemas/users');
let roles = require('../schemas/roles');

// -------------------------
// LẤY DANH SÁCH USER
// -------------------------
router.get('/', async function (req, res, next) {
  try {
    let allUsers = await users.find({ isDeleted: false }).populate({
      path: 'role',
      select: 'name'
    });
    return Response.success(res, allUsers, "Lấy danh sách người dùng thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi lấy danh sách người dùng", 500, error.message);
  }
});

// -------------------------
// LẤY USER THEO ID
// -------------------------
router.get('/:id', async function (req, res, next) {
  try {
    let getUser = await users.findById(req.params.id);
    if (!getUser || getUser.isDeleted) {
      return Response.error(res, "Không tìm thấy người dùng", 404);
    }
    return Response.success(res, getUser, "Lấy thông tin người dùng thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi lấy người dùng", 500, error.message);
  }
});

// -------------------------
// TẠO USER MỚI
// -------------------------
router.post('/', async function (req, res, next) {
  try {
    let roleName = req.body.role ? req.body.role : "USER";
    let role = await roles.findOne({ name: roleName });
    if (!role) return Response.error(res, "Role không tồn tại", 400);

    let newUser = new users({
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
      role: role._id
    });

    await newUser.save();
    return Response.success(res, newUser, "Tạo người dùng thành công", 201);
  } catch (error) {
    return Response.error(res, "Lỗi khi tạo người dùng", 500, error.message);
  }
});

// -------------------------
// CẬP NHẬT USER
// -------------------------
router.put('/:id', async function (req, res, next) {
  try {
    let user = await users.findById(req.params.id);
    if (!user || user.isDeleted) {
      return Response.error(res, "Không tìm thấy người dùng để cập nhật", 404);
    }

    user.email = req.body.email ? req.body.email : user.email;
    user.fullName = req.body.fullName ? req.body.fullName : user.fullName;
    user.password = req.body.password ? req.body.password : user.password;
    await user.save();

    return Response.success(res, user, "Cập nhật người dùng thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi cập nhật người dùng", 500, error.message);
  }
});

module.exports = router;
