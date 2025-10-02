// services/role.service.js
const Role = require("../models/role.model");

exports.createRole = async (data) => {
  return await Role.create(data);
};

exports.getAllRoles = async () => {
  return await Role.find({ isDelete: false });
};

exports.getRoleById = async (id) => {
  return await Role.findOne({ _id: id, isDelete: false });
};

exports.updateRole = async (id, data) => {
  return await Role.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteRole = async (id) => {
  return await Role.findByIdAndUpdate(id, { isDelete: true }, { new: true });
};
