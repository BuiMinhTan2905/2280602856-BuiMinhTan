var express = require('express');
var router = express.Router();
const users = require('../schemas/users');
const roles = require('../schemas/roles');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// -------------------------
// ĐĂNG KÝ
// -------------------------
router.post('/register', async function (req, res) {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return Response.error(res, "Thiếu thông tin bắt buộc", 400);
    }

    // Kiểm tra xem user đã tồn tại chưa
    const existingUser = await users.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return Response.error(res, "Tên đăng nhập hoặc email đã tồn tại", 400);
    }

    // Tìm role USER
    let role = await roles.findOne({ name: "USER" });
    if (!role) {
      return Response.error(res, "Role USER chưa tồn tại trong hệ thống", 400);
    }

    // Mã hoá mật khẩu
    const hashedPassword = bcrypt.hashSync(password, 10);

    // Tạo user mới
    const newUser = new users({
      username,
      email,
      password: hashedPassword,
      role: role._id
    });

    await newUser.save();

    return Response.success(res, { username, email }, "Đăng ký thành công", 201);
  } catch (error) {
    console.error(error);
    return Response.error(res, "Lỗi máy chủ", 500, error.message);
  }
});

// -------------------------
// ĐĂNG NHẬP
// -------------------------
router.post('/login', async function (req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return Response.error(res, "Thiếu username hoặc password", 400);
    }

    const user = await users.findOne({ username }).populate("role");
    if (!user) {
      return Response.error(res, "Người dùng không tồn tại", 404);
    }

    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return Response.error(res, "Sai mật khẩu", 401);
    }

    // Tạo JWT token
    const token = jwt.sign(
      { _id: user._id, role: user.role.name },
      "NNPTUD",
      { expiresIn: "15m" }
    );

    // Lưu token vào cookie
    res.cookie("token", "Bearer " + token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 ngày
    });

    return Response.success(res, { token }, "Đăng nhập thành công");
  } catch (error) {
    console.error(error);
    return Response.error(res, "Lỗi máy chủ", 500, error.message);
  }
});

// -------------------------
// ĐĂNG XUẤT
// -------------------------
router.post("/logout", function (req, res) {
  try {
    res.clearCookie("token");
    return Response.success(res, null, "Đăng xuất thành công");
  } catch (error) {
    return Response.error(res, "Lỗi khi đăng xuất", 500, error.message);
  }
});

// -------------------------
// LẤY THÔNG TIN USER (/me)
// -------------------------
router.get('/me', async function (req, res) {
  try {
    let token = req.headers.authorization || req.cookies.token;
    if (!token || !token.startsWith("Bearer ")) {
      return Response.error(res, "Chưa đăng nhập", 403);
    }

    token = token.split(" ")[1];

    // Xác thực token
    let decoded;
    try {
      decoded = jwt.verify(token, "NNPTUD");
    } catch (err) {
      return Response.error(res, "Token không hợp lệ hoặc đã hết hạn", 403);
    }

    const user = await users.findById(decoded._id)
      .select("username email fullname avatarURL role")
      .populate("role", "name");

    if (!user) {
      return Response.error(res, "Không tìm thấy người dùng", 404);
    }

    return Response.success(res, user, "Lấy thông tin người dùng thành công");
  } catch (error) {
    return Response.error(res, "Lỗi máy chủ", 500, error.message);
  }
});

module.exports = router;
