const express = require('express');
const router = express.Router();
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrder,
  getOrderStats
} = require('../controllers/orderController');
const { protect, user, admin } = require('../middlewares/authMiddleware');

// User routes
router.post('/', protect, user, createOrder);
router.get('/user', protect, user, getUserOrders);
router.get('/:orderId', protect, user, getOrderById);

// Admin routes
router.get('/', protect, admin, getAllOrders);
router.put('/:orderId', protect, admin, updateOrder);
router.get('/stats/overview', protect, admin, getOrderStats);

module.exports = router;