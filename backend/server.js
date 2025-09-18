require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const fileRoutes = require("./routes/fileRoutes");
const adminOrderRoutes = require('./routes/adminOrderRoutes');

const {
  parseToken,
  protect, // login required
  admin,   // only admin can access
  user,    // only user can access
} = require("./middlewares/authMiddleware");

// Connect to database
connectDB(process.env.MONGO_URI);

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://labelsbank.vercel.app",
  "https://admin-labelsbank.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// ✅ Handle all preflight requests
app.options("/*", cors());

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.json({ status: "Server is Running Perfectly." });
});

app.use(parseToken); // add user in req.user

app.use("/api/auth/admin", adminRoutes);
app.use("/api/admin", adminOrderRoutes); 
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/files", fileRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Server Error" });
});

// ✅ Export for Vercel
module.exports = app;