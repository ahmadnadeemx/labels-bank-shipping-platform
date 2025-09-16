const express = require('express');
const router = express.Router();
const {
  createPayment,
  confirmPayment,
  getPaymentById,
  getUserPayments
} = require('../controllers/paymentController');
const { protect, user } = require('../middlewares/authMiddleware');

router.post('/create', protect, user, createPayment);
router.post('/confirm/:paymentId', protect, user, confirmPayment);
router.get('/user', protect, user, getUserPayments);
router.get('/:paymentId', protect, user, getPaymentById);

module.exports = router;