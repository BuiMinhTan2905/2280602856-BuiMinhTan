// services/user.service.js
const User = require("../models/user.model");

exports.createUser = async (data) => {
  return await User.create(data);
};

exports.getAllUsers = async (query) => {
  let filter = { isDelete: false };
  if (query.username) filter.username = { $regex: query.username, $options: "i" };
  if (query.fullName) filter.fullName = { $regex: query.fullName, $options: "i" };
  return await User.find(filter).populate("role");
};

exports.getUserById = async (id) => {
  return await User.findOne({ _id: id, isDelete: false }).populate("role");
};

exports.getUserByUsername = async (username) => {
  return await User.findOne({ username, isDelete: false }).populate("role");
};

exports.updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUser = async (id) => {
  return await User.findByIdAndUpdate(id, { isDelete: true }, { new: true });
};

exports.activateUser = async (email, username) => {
  return await User.findOneAndUpdate(
    { email, username, isDelete: false },
    { status: true },
    { new: true }
  );
};
