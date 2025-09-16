const sendEmail = require('../utils/sendEmail');

// Email templates
const newOrderNotificationToAdmin = (orderId, userName) => `
  <h2>New Order Received</h2>
  <p>A new order has been placed by ${userName}.</p>
  <p>Order ID: ${orderId}</p>
  <p>Please log in to the admin panel to process this order.</p>
`;

const orderCompletedNotificationToUser = (orderId, userName) => `
  <h2>Your Order is Ready</h2>
  <p>Dear ${userName},</p>
  <p>Your order (ID: ${orderId}) has been processed and is ready for download.</p>
  <p>Please log in to your account to download the completed labels.</p>
`;

// Send new order notification to admin
const sendNewOrderEmailToAdmin = async (orderId, userName, adminEmail) => {
  const subject = 'New Order Received - Labels Bank';
  const html = newOrderNotificationToAdmin(orderId, userName);
  
  try {
    await sendEmail(adminEmail, subject, html);
    return true;
  } catch (error) {
    console.error('Failed to send email to admin:', error);
    return false;
  }
};

// Send order completion notification to user
const sendOrderCompletedEmailToUser = async (orderId, userName, userEmail) => {
  const subject = 'Your Order is Ready - Labels Bank';
  const html = orderCompletedNotificationToUser(orderId, userName);
  
  try {
    await sendEmail(userEmail, subject, html);
    return true;
  } catch (error) {
    console.error('Failed to send email to user:', error);
    return false;
  }
};

module.exports = {
  sendNewOrderEmailToAdmin,
  sendOrderCompletedEmailToUser,
};