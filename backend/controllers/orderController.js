const Order = require('../models/Order');
const Payment = require('../models/Payment');
const User = require('../models/User');
const { sendSuccessResponse, sendErrorResponse } = require('../utils/responseUtils');
const { sendNewOrderEmailToAdmin, sendOrderCompletedEmailToUser } = require('../services/emailService');

// Create a new order
const createOrder = async (req, res) => {
  try {
    const { inputFile } = req.body;
    const userId = req.user._id;

    // Create order with pending status
    const order = new Order({
      userId,
      inputFile,
      status: 'pending'
    });

    await order.save();
    
    // Populate user data for response
    await order.populate('userId', 'name email');
    
    sendSuccessResponse(res, order, 'Order created successfully', 201);
  } catch (error) {
    sendErrorResponse(res, 'Failed to create order', 500, error);
  }
};

// Get all orders for a user
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ userId })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    sendSuccessResponse(res, orders, 'Orders retrieved successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to retrieve orders', 500, error);
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user._id;
    
    const order = await Order.findOne({ _id: orderId, userId })
      .populate('userId', 'name email');
    
    if (!order) {
      return sendErrorResponse(res, 'Order not found', 404);
    }
    
    sendSuccessResponse(res, order, 'Order retrieved successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to retrieve order', 500, error);
  }
};

// Admin: Get all orders
const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};
    
    if (status) {
      filter.status = status;
    }
    
    const orders = await Order.find(filter)
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    
    sendSuccessResponse(res, orders, 'Orders retrieved successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to retrieve orders', 500, error);
  }
};

// Admin: Update order status and upload output file
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { outputFile, status, note } = req.body;
    
    const order = await Order.findById(orderId).populate('userId', 'name email');
    
    if (!order) {
      return sendErrorResponse(res, 'Order not found', 404);
    }
    
    // Update order
    if (outputFile) order.outputFile = outputFile;
    if (status) order.status = status;
    if (note) order.note = note;
    
    await order.save();
    
    // If order is completed and output file is uploaded, send notification to user
    if (order.status === 'completed' && order.outputFile) {
      await sendOrderCompletedEmailToUser(
        order._id, 
        order.userId.name, 
        order.userId.email
      );
    }
    
    sendSuccessResponse(res, order, 'Order updated successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to update order', 500, error);
  }
};

// Admin: Get order statistics
const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'pending' });
    const processingOrders = await Order.countDocuments({ status: 'processing' });
    const completedOrders = await Order.countDocuments({ status: 'completed' });
    
    const stats = {
      total: totalOrders,
      pending: pendingOrders,
      processing: processingOrders,
      completed: completedOrders
    };
    
    sendSuccessResponse(res, stats, 'Order statistics retrieved successfully');
  } catch (error) {
    sendErrorResponse(res, 'Failed to retrieve order statistics', 500, error);
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrder,
  getOrderStats,
};