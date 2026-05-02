const Product = require("../models/MongoDBProduct");

// POST /products → Create product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, category, inStock } = req.body;

    // Validation
    if (!name || price === undefined) {
      return res.status(400).json({
        error: "Name and price are required",
      });
    }

    const newProduct = new Product({
      name,
      price,
      category,
      inStock: inStock !== undefined ? inStock : true,
    });

    const savedProduct = await newProduct.save();

    res.status(201).json({
      message: "Product created successfully",
      data: savedProduct,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error creating product",
      details: error.message,
    });
  }
};

// GET /products → Read all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      message: "Products retrieved successfully",
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error fetching products",
      details: error.message,
    });
  }
};

// GET /products/:id → Read one product
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error fetching product",
      details: error.message,
    });
  }
};

// PUT /products/:id → Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, inStock } = req.body;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    // Build update object with only provided fields
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (price !== undefined) updateData.price = price;
    if (category !== undefined) updateData.category = category;
    if (inStock !== undefined) updateData.inStock = inStock;

    // Check if at least one field is being updated
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        error: "At least one field is required for update",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error updating product",
      details: error.message,
    });
  }
};

// DELETE /products/:id → Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
      data: deletedProduct,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error deleting product",
      details: error.message,
    });
  }
};
