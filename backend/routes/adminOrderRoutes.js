const express = require('express');
const router = express.Router();
const {
  getAllOrders,
  getOrderById,
  updateOrder,
  getOrderStats,
  downloadInputFile,
  downloadOutputFile, // Add this
  uploadOutputFile
} = require('../controllers/adminOrderController');
const { protect, admin } = require('../middlewares/authMiddleware');
const { upload } = require('../services/fileService');
const { uploadOutput } = require('../services/fileService'); 

// Admin order routes
router.get('/orders', protect, admin, getAllOrders);
router.get('/orders/stats', protect, admin, getOrderStats);
router.get('/orders/:orderId', protect, admin, getOrderById);
router.put('/orders/:orderId', protect, admin, updateOrder);
router.get('/orders/:orderId/download-input', protect, admin, downloadInputFile);
router.get('/orders/:orderId/download-output', protect, admin, downloadOutputFile); // Add this route
router.post('/orders/:orderId/upload-output', protect, admin, uploadOutput.single('outputFile'), uploadOutputFile);

module.exports = router;