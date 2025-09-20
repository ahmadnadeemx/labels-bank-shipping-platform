const fs = require("fs");
const axios = require("axios");
const csvParser = require("csv-parser");
const Order = require("../models/Order");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseUtils");
const { sendNewOrderEmailToAdmin } = require("../services/emailService");

// Create a new order
const createOrder = async (req, res) => {
  try {
    const { inputFile } = req.body;
    const userId = req.user._id;

    // Ensure only CSV files are allowed
    if (!inputFile || !inputFile.name.endsWith(".csv")) {
      return sendErrorResponse(
        res,
        "Only CSV files are allowed as input.",
        400
      );
    }

    let labelCount = 0;

    try {
      // Download CSV file from Cloudinary (or any URL)
      const response = await axios.get(inputFile.url, {
        responseType: "stream",
      });

      // Parse CSV and count rows
      let rowCount = 0;
      await new Promise((resolve, reject) => {
        response.data
          .pipe(csvParser())
          .on("data", () => rowCount++)
          .on("end", resolve)
          .on("error", reject);
      });

      // Subtract 1 for header row
      labelCount = Math.max(0, rowCount);
    } catch (error) {
      console.error("Error parsing CSV file:", error);
      return sendErrorResponse(res, "Failed to process CSV file", 500);
    }

    // Create order
    const order = new Order({
      userId,
      inputFile,
      labelCount,
      totalAmount: labelCount * 3, // $3 per label
      status: "pending",
    });

    await order.save();
    await order.populate("userId", "name email");

    // Send email notification to admin
    // await sendNewOrderEmailToAdmin(
    //   order?._id?.toString().slice(-8),
    //   order.userId.name,
    //   order.userId.email,
    //   inputFile?.url,
    //   `https://admin-labelsbank.vercel.app/order/${order?._id}`,
    //   new Date().getFullYear(),
    //   process.env.ADMIN_EMAIL
    // );

    sendSuccessResponse(res, order, "Order created successfully", 201);
  } catch (error) {
    // console.log(error);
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

    sendSuccessResponse(
      res,
      stats,
      "Order statistics retrieved successfully",
      200,
      false
    );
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
