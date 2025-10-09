const jwt = require("jsonwebtoken");
const users = require("../schemas/users");
const roles = require("../schemas/roles");
const Response = require("../utils/Response");

// Xác thực người dùng qua token
async function authenticate(req, res, next) {
  try {
    let token = req.headers.authorization || req.cookies.token;
    if (!token || !token.startsWith("Bearer ")) {
      return Response(res, 403, false, "Chưa đăng nhập");
    }

    token = token.split(" ")[1];
    const decoded = jwt.verify(token, "NNPTUD");

    const user = await users.findById(decoded._id).populate("role");
    if (!user) return Response(res, 404, false, "Không tìm thấy người dùng");

    req.user = user;
    next();
  } catch (err) {
    return Response(res, 403, false, "Token không hợp lệ hoặc đã hết hạn");
  }
}

// Kiểm tra quyền
function authorize(rolesAllowed) {
  return (req, res, next) => {
    if (!req.user) return Response(res, 401, false, "Chưa đăng nhập");
    const roleName = req.user.role.name;

    if (!rolesAllowed.includes(roleName)) {
      return Response(res, 403, false, "Không có quyền truy cập");
    }
    next();
  };
}

module.exports = { authenticate, authorize };
