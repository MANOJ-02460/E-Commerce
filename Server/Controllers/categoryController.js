const Category = require('../Models/CategoryModel');

// Create a new category
const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    let category = await Category.findOne({ name });
    if (category) {
      return res.status(400).json({ message: 'Category already exists' });
    }
    category = new Category({ name, description });
    await category.save();
    res.status(201).json({ message: 'Category created successfully', category });
  }
    catch (error) {

    res.status(500).json({ message: 'Server error' });
    }
};


// Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();   
    res.json(categories);
    } catch (error) {
    res.status(500).json({ message: 'Server error' });
    }
};


// Get a single category by ID
const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }       
    res.json(category);
    } catch (error) {
    res.status(500).json({ message: 'Server error' });
    }
};


// Update a category by ID
const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findByIdAndUpdate(
        req.params.id,
        { name, description },
        { new: true }
    );
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json({ message: 'Category updated successfully', category });
    } catch (error) {
    res.status(500).json({ message: 'Server error' });
    }
};


// Delete a category by ID
const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }
        res.json({ message: 'Category deleted successfully' });
    } catch (error) {

        res.status(500).json({ message: 'Server error' });
    }
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
};