const Order = require("../models/Order");
const Payment = require("../models/Payment");
const {
  sendSuccessResponse,
  sendErrorResponse,
} = require("../utils/responseUtils");
const {
  createPaymentIntent,
  confirmPaymentIntent,
} = require("../services/stripeService");
const { sendNewOrderEmailToAdmin } = require("../services/emailService");
const User = require("../models/User");

// Create payment intent
const createPayment = async (req, res) => {
  try {
    const { orderId, amount } = req.body;
    const userId = req.user._id;

    // Verify order exists and belongs to user
    const order = await Order.findOne({ _id: orderId, userId });

    if (!order) {
      return sendErrorResponse(res, "Order not found", 404);
    }

    // Check if order already has a payment
    let payment;
    if (order.paymentId) {
      payment = await Payment.findById(order.paymentId);
      if (payment && payment.status === "paid") {
        return sendErrorResponse(res, "Order already paid", 400);
      }
    }

    // Create payment intent with Stripe
    const paymentIntent = await createPaymentIntent(amount);

    // Create or update payment record
    if (payment) {
      payment.stripeId = paymentIntent.id;
      payment.amount = amount;
      payment.status = "pending";
      await payment.save();
    } else {
      payment = new Payment({
        orderId,
        userId,
        stripeId: paymentIntent.id,
        amount,
        status: "pending",
      });
      await payment.save();

      // Link payment to order
      order.paymentId = payment._id;
      await order.save();
    }

    sendSuccessResponse(
      res,
      {
        clientSecret: paymentIntent.client_secret,
        paymentId: payment._id,
      },
      "Payment intent created successfully"
    );
  } catch (error) {
    sendErrorResponse(res, "Failed to create payment", 500, error);
  }
};

// Confirm payment
const confirmPayment = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user._id;

    // Get payment record
    const payment = await Payment.findOne({ _id: paymentId, userId }).populate(
      "orderId"
    );

    if (!payment) {
      return sendErrorResponse(res, "Payment not found", 404);
    }

    // Confirm payment with Stripe
    const paymentIntent = await confirmPaymentIntent(payment.stripeId);

    if (paymentIntent.status === "succeeded") {
      // Update payment status
      payment.status = "paid";
      await payment.save();

      // Update order status
      payment.orderId.status = "processing";
      await payment.orderId.save();

      // Send notification to admin
      const user = await User.findById(userId);
      await sendNewOrderEmailToAdmin(
        payment?.orderId?._id?.toString().slice(-8), 
        user?.name,
        user?.email,
        payment?.orderId?.inputFile?.url, // ✅ fixed
        `https://admin-labelsbank.vercel.app/order/${payment?.orderId?._id}`, 
        new Date().getFullYear(),
        process.env.ADMIN_EMAIL
      );

      sendSuccessResponse(
        res,
        { payment, order: payment.orderId },
        "Payment confirmed successfully"
      );
    } else {
      payment.status = "failed";
      await payment.save();

      sendErrorResponse(res, "Payment failed", 400);
    }
  } catch (error) {
    // console.log("error e: ", error);
    sendErrorResponse(res, "Failed to confirm payment", 500, error);
  }
};

// Get payment by ID
const getPaymentById = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const userId = req.user._id;

    const payment = await Payment.findOne({ _id: paymentId, userId })
      .populate("orderId")
      .populate("userId", "name email");

    if (!payment) {
      return sendErrorResponse(res, "Payment not found", 404);
    }

    sendSuccessResponse(res, payment, "Payment retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve payment", 500, error);
  }
};

// Get all payments for a user
const getUserPayments = async (req, res) => {
  try {
    const userId = req.user._id;

    const payments = await Payment.find({ userId })
      .populate("orderId")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    sendSuccessResponse(res, payments, "Payments retrieved successfully");
  } catch (error) {
    sendErrorResponse(res, "Failed to retrieve payments", 500, error);
  }
};

module.exports = {
  createPayment,
  confirmPayment,
  getPaymentById,
  getUserPayments,
};
