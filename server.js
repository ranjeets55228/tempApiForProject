const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const cartRoutes = require("./routes/cartRoutes");
const webhookRoutes = require("./routes/webhookRoutes");

const app = express();
const port = process.env.PORT || 3000;

// Connect Database
connectDB();

// Middleware
app.use(express.json());
app.use(cors());

// Health Check
app.get("/", (req, res) => {
  res.json({ message: "Cart API Running" });
});

// Routes
app.use("/api/cart", cartRoutes);
app.use("/api/webhooks", webhookRoutes);

// Start Server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
