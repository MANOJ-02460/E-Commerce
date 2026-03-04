const Product = require("../Models/productModel");
const Subcategory = require("../Models/subcategoryModel");


/* ================= CREATE PRODUCT ================= */
const createProduct = async (req, res) => {
  try {
    let {
      name,
      subcategoryId,
      price,
      mrp,
      description,
      stock,
      sizes,
      colors,
    } = req.body;

    // ✅ Convert numbers safely
    mrp = Number(mrp);
    price = Number(price);
    stock = Number(stock) || 0;

    if (mrp == null || price == null) {
      return res.status(400).json({
        message: "MRP and Price are required",
      });
    }

    if (price > mrp) {
      return res.status(400).json({
        message: "Selling price cannot be greater than MRP",
      });
    }

    const imageUrls = req.files ? req.files.map((f) => f.path) : [];

    const product = await Product.create({
      name,
      subcategoryId,
      mrp,
      price,
      description,
      stock,
      sizes: sizes || [],
      colors: colors || [],
      images: imageUrls,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);
    res.status(500).json({
      message: "Error creating product",
      error: error.message,
    });
  }
};



const getProducts = async (req, res) => {
  try {
    const { slug } = req.query;
    let filter = {};

    if (slug) {
      const cleanSlug = slug.trim().toLowerCase();

      const subcategory = await Subcategory.findOne({ slug: cleanSlug }).lean();

      if (!subcategory) {
        return res.status(404).json({
          success: false,
          message: "Subcategory not found",
          data: []
        });
      }

      filter.subcategoryId = subcategory._id;
    }

    const products = await Product.find(filter)
      .populate("subcategoryId", "name")
      .lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });

  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
};





/* ================= GET PRODUCT BY ID ================= */
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("subcategoryId");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
    });
  }
};

/* ================= UPDATE PRODUCT ================= */
const updateProduct = async (req, res) => {
  try {
    let updatedData = { ...req.body };

    // ✅ Safe number conversions (IMPORTANT FIX)
    if (updatedData.mrp !== undefined)
      updatedData.mrp = Number(updatedData.mrp);

    if (updatedData.price !== undefined)
      updatedData.price = Number(updatedData.price);

    if (updatedData.stock !== undefined)
      updatedData.stock = Number(updatedData.stock);

    if (
      updatedData.mrp !== undefined &&
      updatedData.price !== undefined &&
      updatedData.price > updatedData.mrp
    ) {
      return res.status(400).json({
        message: "Selling price cannot be greater than MRP",
      });
    }

    if (req.files?.length) {
      updatedData.images = req.files.map((f) => f.path);
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
    });
  }
};

/* ================= DELETE PRODUCT ================= */
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
