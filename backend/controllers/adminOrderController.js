const Order = require("../models/Order");
const User = require("../models/User");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseUtils");
const { sendOrderCompletedEmailToUser } = require("../services/emailService");
const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Get all orders with filtering and pagination
const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10, search } = req.query;
    let filter = {};

    // Apply status filter
    if (status && status !== "all") {
      filter.status = status;
    }

    // Apply search filter
    if (search) {
      const users = await User.find({
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      }).select("_id");

      filter.$or = [
        { _id: { $regex: search, $options: "i" } },
        { "inputFile.name": { $regex: search, $options: "i" } },
        { userId: { $in: users.map((u) => u._id) } },
      ];
    }

    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { createdAt: -1 },
      populate: "userId",
      lean: true,
    };

    // Using aggregate for better search functionality
    const aggregation = Order.aggregate([
      { $match: filter },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $match: search
          ? {
              $or: [
                { _id: { $regex: search, $options: "i" } },
                { "inputFile.name": { $regex: search, $options: "i" } },
                { "user.name": { $regex: search, $options: "i" } },
                { "user.email": { $regex: search, $options: "i" } },
              ],
            }
          : {},
      },
    ]);

    const orders = await Order.aggregatePaginate(aggregation, options);
    sendSuccessResponse(
      res,
      orders,
      "Orders retrieved successfully",
      200,
      false
    );
  } catch (error) {
    console.log(error);
    sendErrorResponse(res, "Failed to retrieve orders", 500, error);
  }
};

// Get order by ID
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId)
      .populate("userId", "name email contactNo")
      .populate("paymentId");

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    sendSuccessResponse(res, order, "Order retrieved successfully", 200, false);
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve order", 500, error);
  }
};

// Update order
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, note, labelCount } = req.body;

    const order = await Order.findById(orderId).populate(
      "userId",
      "name email"
    );

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    // Update order fields
    if (status) order.status = status;
    if (note) order.note = note;
    if (labelCount !== undefined) {
      order.labelCount = labelCount;
      order.totalAmount = labelCount * 3;
    }

    await order.save();

    // Send email notification if order is completed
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

// Download input file
const downloadInputFile = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order || !order.inputFile) {
      return sendErrorResponse(res, "File not found", 404);
    }

    // For Cloudinary files, we need to use the proper download URL
    let downloadUrl = order.inputFile.url;

    // If it's a Cloudinary URL, add download parameter for proper file handling
    if (downloadUrl.includes("cloudinary.com")) {
      // Extract public ID from Cloudinary URL
      const urlParts = downloadUrl.split("/");
      const publicIdWithExtension = urlParts.slice(-2).join("/");
      const publicId = publicIdWithExtension.split(".")[0];

      // Create download URL that forces file download
      downloadUrl = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/raw/upload/fl_attachment/${publicIdWithExtension}`;
    }

    // Set headers for file download
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${order.inputFile.name}"`
    );
    res.setHeader(
      "Content-Type",
      order.inputFile.type || "application/octet-stream"
    );

    // Stream the file from Cloudinary or external URL
    const response = await axios({
      method: "GET",
      url: downloadUrl,
      responseType: "stream",
    });

    response.data.pipe(res);
  } catch (error) {
    sendErrorResponse(res, "Failed to download file", 500, error);
  }
};
// Download output file
const downloadOutputFile = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);

    if (!order || !order.outputFile) {
      return sendErrorResponse(res, "Output file not found", 404);
    }

    // For Cloudinary files, create proper download URL
    let downloadUrl = order.outputFile.url;

    // If it's a Cloudinary URL, add download parameter
    if (downloadUrl.includes("cloudinary.com")) {
      // Extract public ID from Cloudinary URL
      const urlParts = downloadUrl.split("/");
      const publicIdWithExtension = urlParts.slice(-2).join("/");
      const publicId = publicIdWithExtension.split(".")[0];

      // Create download URL that forces file download
      downloadUrl = `https://res.cloudinary.com/${process.env.CLOUDINARY_CLOUD_NAME}/raw/upload/fl_attachment/${publicIdWithExtension}`;
    }

    // Set headers for file download
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${order.outputFile.name}"`
    );
    res.setHeader(
      "Content-Type",
      order.outputFile.type || "application/octet-stream"
    );

    // Stream the file
    const response = await axios({
      method: "GET",
      url: downloadUrl,
      responseType: "stream",
    });

    response.data.pipe(res);
  } catch (error) {
    sendErrorResponse(res, "Failed to download output file", 500, error);
  }
};
// Upload output file
const uploadOutputFile = async (req, res) => {
  try {
    const { orderId } = req.params;

    if (!req.file) {
      return sendErrorResponse(res, "No output file uploaded", 400);
    }

    const order = await Order.findById(orderId).populate(
      "userId",
      "name email"
    );

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    // Update order with output file
    order.outputFile = {
      url: req.file.path,
      name: req.file.originalname,
      type: req.file.mimetype,
    };

    // Mark order as completed
    order.status = "completed";

    await order.save();

    // Send email notification to user
    await sendOrderCompletedEmailToUser(
      order._id,
      order.userId.name,
      order.userId.email
    );

    sendSuccessResponse(res, order, "Output file uploaded successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to upload output file", 500, error);
  }
};

// Get order statistics
const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "pending" });
    const processingOrders = await Order.countDocuments({
      status: "processing",
    });
    const completedOrders = await Order.countDocuments({ status: "completed" });

    // Calculate total revenue
    const revenueResult = await Order.aggregate([
      { $match: { status: "completed" } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    const stats = {
      total: totalOrders,
      pending: pendingOrders,
      processing: processingOrders,
      completed: completedOrders,
      totalRevenue: totalRevenue,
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

module.exports = {
  getAllOrders,
  getOrderById,
  updateOrder,
  downloadInputFile,
  downloadOutputFile,
  uploadOutputFile,
  getOrderStats,
};
