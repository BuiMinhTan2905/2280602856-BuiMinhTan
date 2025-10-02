const userService = require("../services/user.service");
const { successResponse, errorResponse } = require("../utils/response");

// Tạo user
exports.createUser = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    return successResponse(res, "User created successfully", user, 201);
  } catch (err) {
    return errorResponse(res, "Failed to create user", err.message, 400);
  }
};

// Lấy tất cả users (có filter username, fullName)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers(req.query);
    return successResponse(res, "Get all users successfully", users);
  } catch (err) {
    return errorResponse(res, "Failed to get users", err.message, 400);
  }
};

// Lấy user theo ID
exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return errorResponse(res, "User not found", null, 404);
    return successResponse(res, "Get user by ID successfully", user);
  } catch (err) {
    return errorResponse(res, "Failed to get user by ID", err.message, 400);
  }
};

// Lấy user theo username
exports.getUserByUsername = async (req, res) => {
  try {
    const user = await userService.getUserByUsername(req.params.username);
    if (!user) return errorResponse(res, "User not found", null, 404);
    return successResponse(res, "Get user by username successfully", user);
  } catch (err) {
    return errorResponse(res, "Failed to get user by username", err.message, 400);
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    if (!user) return errorResponse(res, "User not found", null, 404);
    return successResponse(res, "User updated successfully", user);
  } catch (err) {
    return errorResponse(res, "Failed to update user", err.message, 400);
  }
};

// Soft delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await userService.deleteUser(req.params.id);
    if (!user) return errorResponse(res, "User not found", null, 404);
    return successResponse(res, "User deleted successfully (soft delete)", user);
  } catch (err) {
    return errorResponse(res, "Failed to delete user", err.message, 400);
  }
};

// ✅ Kích hoạt user bằng email + username
exports.activateUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await userService.activateUser(email, username);
    if (!user) return errorResponse(res, "Invalid email or username", null, 404);
    return successResponse(res, "User activated successfully", user);
  } catch (err) {
    return errorResponse(res, "Failed to activate user", err.message, 400);
  }
};
