const express = require("express");
const router = express.Router();
const sqlController = require("../controllers/SQLController");

// POST /api/sql/products → Create product
router.post("/products", sqlController.createProduct);

// GET /api/sql/products → Read all products
router.get("/products", sqlController.getAllProducts);

// GET /api/sql/products/:id → Read one product
router.get("/products/:id", sqlController.getProductById);

// PUT /api/sql/products/:id → Update product
router.put("/products/:id", sqlController.updateProduct);

// DELETE /api/sql/products/:id → Delete product
router.delete("/products/:id", sqlController.deleteProduct);

module.exports = router;
