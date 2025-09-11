require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");

const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const { parseToken } = require("./middlewares/authMiddleware");

// Connect to database
connectDB(process.env.MONGO_URI);

const app = express(); 

// Allowed origins
const allowedOrigins = [
  "https://labelsbank.vercel.app",
  "https://admin-labelsbank.vercel.app",
  "http://localhost:3000",
  "http://localhost:5173",
];

// ✅ CORS config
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

// ✅ Handle preflight requests
app.options("*", cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.get("/", (req, res) => {
  res.json({ status: "Server is Running Perfectly." });
});

app.use(parseToken);

app.use("/api/auth/admin", adminRoutes);
app.use("/api/users", userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Server Error" });
});

// ✅ Export for Vercel
module.exports = app;
