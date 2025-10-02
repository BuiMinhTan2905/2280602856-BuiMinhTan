const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const userRoutes = require("./routes/user.routes");
const roleRoutes = require("./routes/role.routes");
const connectDB = require("./config/db");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Kết nối DB
connectDB();

// ✅ Route mặc định
app.get("/", (req, res) => {
  res.send("✅ API is running 🚀. Try /api/users or /api/roles");
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/roles", roleRoutes);

// ✅ Middleware xử lý 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
