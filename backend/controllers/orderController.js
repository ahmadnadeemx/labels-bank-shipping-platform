const Order = require("../models/Order");
const Payment = require("../models/Payment");
const User = require("../models/User");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseUtils");
const {
  sendNewOrderEmailToAdmin,
  sendOrderCompletedEmailToUser,
} = require("../services/emailService");

// Create a new order
const createOrder = async (req, res) => {
  try {
    const { inputFile } = req.body;
    const userId = req.user._id;

    // Calculate label count from CSV file
    let labelCount = 0;
    if (inputFile.url && inputFile.name.endsWith(".csv")) {
      try {
        // For simplicity, we'll assume the label count is the number of rows minus header
        // In a real implementation, you might want to download and parse the CSV
        // For now, we'll set a default or use a placeholder
        labelCount = 10; // Default value, will be updated when admin processes
      } catch (error) {
        console.error("Error calculating label count:", error);
        labelCount = 0;
      }
    }

    // Create order with pending status
    const order = new Order({
      userId,
      inputFile,
      labelCount,
      totalAmount: labelCount * 3, // $3 per label
      status: "pending",
    });

    await order.save();

    // Populate user data for response
    await order.populate("userId", "name email");

    sendSuccessResponse(res, order, "Order created successfully", 201);
  } catch (error) {
    sendErrorResponse(res, "Failed to create order", 500, error);
  }
};

// Get all orders for a user (including pending payment orders)
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ userId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    sendSuccessResponse(res, orders, "Orders retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve orders", 500, error);
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    const userId = req.user._id;

    const order = await Order.findOne({ _id: orderId, userId }).populate(
      "userId",
      "name email"
    );

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    sendSuccessResponse(res, order, "Order retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve order", 500, error);
  }
};

// Admin: Update order with actual label count and recalculate amount
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { outputFile, status, note, labelCount } = req.body;

    const order = await Order.findById(orderId).populate(
      "userId",
      "name email"
    );

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    // Update order
    if (outputFile) order.outputFile = outputFile;
    if (status) order.status = status;
    if (note) order.note = note;

    // Update label count and recalculate amount if provided
    if (labelCount !== undefined) {
      order.labelCount = labelCount;
      order.totalAmount = labelCount * 3; // $3 per label
    }

    await order.save();

    // If order is completed and output file is uploaded, send notification to user
    if (order.status === "completed" && order.outputFile) {
      await sendOrderCompletedEmailToUser(
        order._id,
        order.userId.name,
        order.userId.email
      );
    }

    sendSuccessResponse(res, order, "Order updated successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to update order", 500, error);
  }
};

// Admin: Get order statistics
const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const processingOrders = await Order.countDocuments({
      status: "processing",
    });
    const completedOrders = await Order.countDocuments({ status: "completed" });

    const stats = {
      total: totalOrders,
      pending: pendingOrders,
      processing: processingOrders,
      completed: completedOrders,
    };

    sendSuccessResponse(res, stats, "Order statistics retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve order statistics", 500, error);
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
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    sendSuccessResponse(res, orders, "Orders retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve orders", 500, error);
  }
};

module.exports = {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrder,
  getOrderStats,
  getAllOrders,
};
