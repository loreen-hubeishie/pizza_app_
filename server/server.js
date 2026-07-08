const express = require("express");
const cors = require("cors");

const menuRoutes = require("./routes/menuRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

// Use the environment PORT if it exists, otherwise use port 3001.
const PORT = process.env.PORT || 3001;

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Health check endpoint, used to verify that the server is running
app.get("/", (req, res) => {
  res.status(200).json({ message: "Pizza Ordering API is running" });
});

// Register menu API routes
app.use("/api/menu", menuRoutes);

// Register order API routes
app.use("/api/orders", orderRoutes);

// Handle requests to routes that do not exist
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler that returns the correct status code and error message
app.use((error, req, res, next) => {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    error: error.message || "Internal server error"
  });
});

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});