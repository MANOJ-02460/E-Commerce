const Subcategory = require('../Models/subcategoryModel');


// Create a new subcategory
const createSubcategory = async (req, res) => {
    try {
        const { name, categoryId, description } = req.body;

        const newSubcategory = new Subcategory({
            name,
            categoryId,
            description
        });

        const savedSubcategory = await newSubcategory.save();

        res.status(201).json(savedSubcategory);

    } catch (error) {
        console.error("CREATE SUBCATEGORY ERROR:", error); 

        res.status(500).json({
            message: 'Error creating subcategory',
            error: error.message 
        });
    }
};



// Get all subcategories
const getSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find().populate('categoryId');  
        res.status(200).json(subcategories);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching subcategories', error });
    }
};

// Get subcategory by ID

const getSubcategoryById = async (req, res) => {
    try {
        const subcategory = await Subcategory.findById(req.params.id).populate('categoryId');
        if (!subcategory) {
            return res.status(404).json({ message: 'Subcategory not found' });
        }
        res.status(200).json(subcategory);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching subcategory', error });

    }
};

// Update subcategory
const updateSubcategory = async (req, res) => {
    try {
        const updatedSubcategory = await Subcategory.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedSubcategory) {
            return res.status(404).json({ message: 'Subcategory not found' });
        }
        res.status(200).json(updatedSubcategory);
    } catch (error) {
        res.status(500).json({ message: 'Error updating subcategory', error });
    }
};

// Delete subcategory
const deleteSubcategory = async (req, res) => {
    try {
        const deletedSubcategory = await Subcategory.findByIdAndDelete(req.params.id);
        if (!deletedSubcategory) {
            return res.status(404).json({ message: 'Subcategory not found' });
        }
        res.status(200).json({ message: 'Subcategory deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting subcategory', error });
    }
};

module.exports = {
    createSubcategory,
    getSubcategories,
    getSubcategoryById,
    updateSubcategory,
    deleteSubcategory
};


