const express = require("express");
const router = express.Router();
const noSQLController = require("../controllers/NoSQLController");

// POST /api/nosql/products → Create product
router.post("/products", noSQLController.createProduct);

// GET /api/nosql/products → Read all products
router.get("/products", noSQLController.getAllProducts);

// GET /api/nosql/products/:id → Read one product
router.get("/products/:id", noSQLController.getProductById);

// PUT /api/nosql/products/:id → Update product
router.put("/products/:id", noSQLController.updateProduct);

// DELETE /api/nosql/products/:id → Delete product
router.delete("/products/:id", noSQLController.deleteProduct);

module.exports = router;
