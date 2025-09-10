require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const connectDB = require('./config/db');

const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const { parseToken } = require('./middlewares/authMiddleware');

// Connect to database
connectDB(process.env.MONGO_URI);

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());

app.get('/', (req, res) => {
  res.json({status : 'Server is Running Perfectelly.'});
}
);


app.use(parseToken)

// Routes
app.use('/api/auth/admin', adminRoutes);
app.use("/api/users", userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Fragraze Server is Running perfectly' });
});



// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

const PORT = process.env.PORT || 4500;

app.listen(PORT, () => console.log(`Server running on port http://localhost:${PORT}`));