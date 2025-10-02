const roleService = require("../services/role.service");

exports.createRole = async (req, res) => {
  try {
    const role = await roleService.createRole(req.body);
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllRoles = async (req, res) => {
  try {
    const roles = await roleService.getAllRoles(req.query);
    res.json(roles);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getRoleById = async (req, res) => {
  try {
    const role = await roleService.getRoleById(req.params.id);
    if (!role) return res.status(404).json({ message: "Role not found" });
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const role = await roleService.updateRole(req.params.id, req.body);
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteRole = async (req, res) => {
  try {
    const role = await roleService.deleteRole(req.params.id);
    res.json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
