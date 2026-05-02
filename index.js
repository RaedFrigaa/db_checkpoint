require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const { initializeDatabase } = require("./models/SQLProduct");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Import routes
const noSQLRoutes = require("./routes/noSQLRoutes");
const sqlRoutes = require("./routes/sqlRoutes");

// Connect to MongoDB
const connectMongoDB = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://localhost:27017/db_checkpoint";
    await mongoose.connect(mongoURI);
    console.log("✓ MongoDB connected successfully");
  } catch (error) {
    console.error("✗ MongoDB connection error:", error.message);
  }
};

// Initialize MySQL database
const initializeMySQL = async () => {
  try {
    await initializeDatabase();
  } catch (error) {
    console.error("✗ MySQL initialization error:", error.message);
  }
};

// Register routes
app.use("/api/nosql", noSQLRoutes);
app.use("/api/sql", sqlRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    error: "Internal server error",
    details: err.message,
  });
});

// Start server
const startServer = async () => {
  try {
    // Connect to databases
    await connectMongoDB();
    await initializeMySQL();

    app.listen(PORT, () => {
      console.log(`\n✓ Server running on http://localhost:${PORT}`);
      console.log("\nAvailable endpoints:");
      console.log("  MongoDB (NoSQL):");
      console.log(`    POST   /api/nosql/products`);
      console.log(`    GET    /api/nosql/products`);
      console.log(`    GET    /api/nosql/products/:id`);
      console.log(`    PUT    /api/nosql/products/:id`);
      console.log(`    DELETE /api/nosql/products/:id`);
      console.log("\n  MySQL (SQL):");
      console.log(`    POST   /api/sql/products`);
      console.log(`    GET    /api/sql/products`);
      console.log(`    GET    /api/sql/products/:id`);
      console.log(`    PUT    /api/sql/products/:id`);
      console.log(`    DELETE /api/sql/products/:id`);
      console.log("\n  Health Check:");
      console.log(`    GET    /health\n`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
