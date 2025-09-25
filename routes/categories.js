const express = require('express');
const router = express.Router();
const Category = require('../schemas/Category');

// Lấy danh sách category
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Lấy chi tiết 1 category
router.get('/:id', getCategory, (req, res) => {
  res.json(res.category);
});

// Thêm category
router.post('/', async (req, res) => {
  const category = new Category({
    name: req.body.name
  });
  try {
    const newCategory = await category.save();
    res.status(201).json(newCategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Cập nhật category
router.put('/:id', getCategory, async (req, res) => {
  if (req.body.name != null) res.category.name = req.body.name;

  try {
    const updatedCategory = await res.category.save();
    res.json(updatedCategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Xóa category
router.delete('/:id', getCategory, async (req, res) => {
  try {
    await res.category.deleteOne();
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware tìm category
async function getCategory(req, res, next) {
  let category;
  try {
    category = await Category.findById(req.params.id);
    if (category == null) {
      return res.status(404).json({ message: 'Không tìm thấy category' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
  res.category = category;
  next();
}

module.exports = router;
