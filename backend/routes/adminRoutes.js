const express = require('express');
const router = express.Router();
const { login, loginWithToken, signup } = require('../controllers/adminController');
const adminMiddleware  = require("../middlewares/adminMiddleware")

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (protected route)
router.get('/me', adminMiddleware, loginWithToken);

// POST /api/auth/signup
// router.post('/signup', signup);

module.exports = router;