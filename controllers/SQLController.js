const { pool } = require("../models/SQLProduct");

// POST /products → Create product
exports.createProduct = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { name, price, category, inStock } = req.body;

    // Validation
    if (!name || price === undefined) {
      return res.status(400).json({
        error: "Name and price are required",
      });
    }

    const query =
      "INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)";
    const values = [
      name,
      price,
      category || null,
      inStock !== undefined ? inStock : true,
    ];

    const [result] = await connection.execute(query, values);

    res.status(201).json({
      message: "Product created successfully",
      data: {
        id: result.insertId,
        name,
        price,
        category: category || null,
        inStock: inStock !== undefined ? inStock : true,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: "Error creating product",
      details: error.message,
    });
  } finally {
    connection.release();
  }
};

// GET /products → Read all products
exports.getAllProducts = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const query = "SELECT * FROM products";
    const [products] = await connection.execute(query);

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
  } finally {
    connection.release();
  }
};

// GET /products/:id → Read one product
exports.getProductById = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { id } = req.params;

    // Validation
    if (!id || isNaN(id)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    const query = "SELECT * FROM products WHERE id = ?";
    const [products] = await connection.execute(query, [id]);

    if (products.length === 0) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product retrieved successfully",
      data: products[0],
    });
  } catch (error) {
    res.status(500).json({
      error: "Error fetching product",
      details: error.message,
    });
  } finally {
    connection.release();
  }
};

// PUT /products/:id → Update product
exports.updateProduct = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { id } = req.params;
    const { name, price, category, inStock } = req.body;

    // Validation
    if (!id || isNaN(id)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    // Check if product exists
    const [existingProduct] = await connection.execute(
      "SELECT * FROM products WHERE id = ?",
      [id],
    );

    if (existingProduct.length === 0) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    // Build dynamic update query
    const updateFields = [];
    const updateValues = [];

    if (name !== undefined) {
      updateFields.push("name = ?");
      updateValues.push(name);
    }
    if (price !== undefined) {
      updateFields.push("price = ?");
      updateValues.push(price);
    }
    if (category !== undefined) {
      updateFields.push("category = ?");
      updateValues.push(category);
    }
    if (inStock !== undefined) {
      updateFields.push("inStock = ?");
      updateValues.push(inStock);
    }

    // Check if at least one field is being updated
    if (updateFields.length === 0) {
      return res.status(400).json({
        error: "At least one field is required for update",
      });
    }

    updateValues.push(id); // Add id for WHERE clause

    const query = `UPDATE products SET ${updateFields.join(", ")} WHERE id = ?`;
    await connection.execute(query, updateValues);

    // Fetch and return updated product
    const [updatedProduct] = await connection.execute(
      "SELECT * FROM products WHERE id = ?",
      [id],
    );

    res.status(200).json({
      message: "Product updated successfully",
      data: updatedProduct[0],
    });
  } catch (error) {
    res.status(500).json({
      error: "Error updating product",
      details: error.message,
    });
  } finally {
    connection.release();
  }
};

// DELETE /products/:id → Delete product
exports.deleteProduct = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { id } = req.params;

    // Validation
    if (!id || isNaN(id)) {
      return res.status(400).json({
        error: "Invalid product ID",
      });
    }

    // Fetch product before deletion
    const [productToDelete] = await connection.execute(
      "SELECT * FROM products WHERE id = ?",
      [id],
    );

    if (productToDelete.length === 0) {
      return res.status(404).json({
        error: "Product not found",
      });
    }

    // Delete the product
    const query = "DELETE FROM products WHERE id = ?";
    await connection.execute(query, [id]);

    res.status(200).json({
      message: "Product deleted successfully",
      data: productToDelete[0],
    });
  } catch (error) {
    res.status(500).json({
      error: "Error deleting product",
      details: error.message,
    });
  } finally {
    connection.release();
  }
};
