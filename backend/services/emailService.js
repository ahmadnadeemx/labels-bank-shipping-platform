const sendEmail = require("../utils/sendEmail");

// Email templates
const newOrderNotificationToAdmin = (
  orderId,
  userName,
  userEmail,
  adminPanelLink,
  labelsData,
  year
) => `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>New Order Received</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f8fafc; color: #334155; line-height: 1.6;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc;">
    <tr>
      <td align="center" valign="top">
        <table width="620" cellpadding="0" cellspacing="0" border="0" style="margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0;">
          <!-- Branding -->
          <tr>
            <td bgcolor="#000000" align="center" style="padding: 15px;">
              <img src="https://res.cloudinary.com/djv2iuflc/image/upload/v1758406354/logo_s6h2ma.png" alt="Labels Bank Logo" width="120" style="display: block; max-width: 120px;" />
            </td>
          </tr>
          
          <!-- Header -->
          <tr>
            <td bgcolor="#3b82f6" align="center" style="color: #ffffff; padding: 20px; font-size: 22px; font-weight: bold;">
              📥 New Order Received
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 25px 30px;">
              <h2 style="margin: 0 0 18px; color: #1e293b; font-weight: 600; font-size: 20px;">Hello Admin,</h2>
              <p style="margin-bottom: 20px; font-size: 15px;">A new label creation order has been placed and paid successfully. Please log in to the admin panel to process it.</p>
              
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #e2e8f0; border-left: 5px solid #3b82f6;">
                <tr>
                  <td>
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="140" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 10px;">Order ID:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 10px;">${orderId}</td>
                      </tr>
                      <tr>
                        <td width="140" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 10px;">User Name:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 10px;">${userName}</td>
                      </tr>
                      <tr>
                        <td width="140" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 10px;">User Email:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 10px;">${userEmail}</td>
                      </tr>
                      <tr>
                        <td width="140" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 10px;">Payment Status:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 10px;">
                          <span style="display: inline-block; padding: 4px 10px; border-radius: 100px; font-size: 13px; font-weight: 500; background: #dcfce7; color: #166534;">✅ Paid</span>
                        </td>
                      </tr>
                      <tr>
                        <td width="140" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 20px;">Order Status:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 20px;">
                          <span style="display: inline-block; padding: 4px 10px; border-radius: 100px; font-size: 13px; font-weight: 500; background: #ffedd5; color: #9a3412;">⏳ Pending</span>
                        </td>
                      </tr>
                    </table>
                    
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center">
                          <a href="${labelsData}" style="display: inline-block; background-color: #10b981; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 10px 0;" download>
                            ⬇ Download Labels Data
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center">
                    <a href="${adminPanelLink}" style="display: inline-block; background-color: #3b82f6; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 10px 0;">
                      🚀 Go to Admin Panel
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#f1f5f9" align="center" style="padding: 20px; font-size: 13px; color: #64748b; border-top: 1px solid #e2e8f0;">
              © ${year} Labels Bank | Confidential Admin Notification
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

const orderCompletedNotificationToUser = (userName, orderId, userDownloadLink, userDashboardLink, year) => `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>Your Order is Ready</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f8fafc; color: #334155; line-height: 1.6;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc;">
    <tr>
      <td align="center" valign="top">
        <table width="620" cellpadding="0" cellspacing="0" border="0" style="margin: 30px auto; background: #ffffff; border-radius: 8px; overflow: hidden; border: 1px solid #e2e8f0;">
          <!-- Branding -->
          <tr>
            <td bgcolor="#000000" align="center" style="padding: 20px;">
              <div style="color: white; font-size: 20px; font-weight: bold; letter-spacing: 0.5px;">Labels Bank</div>
            </td>
          </tr>
          
          <!-- Header -->
          <tr>
            <td bgcolor="#10b981" align="center" style="color: #ffffff; padding: 20px; font-size: 22px; font-weight: bold;">
              ✅ Your Labels Are Ready
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 25px 30px;">
              <h2 style="margin: 0 0 18px; color: #1e293b; font-weight: 600; font-size: 20px;">Hello ${userName},</h2>
              <p style="margin-bottom: 20px; font-size: 15px; color: #475569;">Your label creation order has been completed successfully. You can now download your file or visit your dashboard to manage your orders.</p>
              
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background: #f0fdf4; padding: 20px; border-radius: 8px; margin: 25px 0; border: 1px solid #dcfce7; border-left: 5px solid #10b981;">
                <tr>
                  <td>
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="120" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 10px;">Order ID:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 10px;">${orderId}</td>
                      </tr>
                      <tr>
                        <td width="120" style="font-weight: bold; color: #475569; font-size: 14px; padding-bottom: 20px;">Status:</td>
                        <td style="font-weight: 500; color: #1e293b; padding-bottom: 20px;">
                          <span style="display: inline-block; padding: 6px 12px; border-radius: 100px; font-size: 13px; font-weight: 500; background: #dcfce7; color: #166534;">Completed</span>
                        </td>
                      </tr>
                    </table>
                    
                    <table width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td align="center">
                          <a href="${userDownloadLink}" style="display: inline-block; background-color: #10b981; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 5px;">
                            📄 Download Labels
                          </a>
                          <a href="${userDashboardLink}" style="display: inline-block; background-color: #3b82f6; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 15px; margin: 5px;">
                            📊 Go to Dashboard
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <p style="margin-bottom: 20px; font-size: 15px; color: #475569;">If you have any questions or need further assistance, please don't hesitate to contact our support team.</p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td bgcolor="#f1f5f9" align="center" style="padding: 20px; font-size: 13px; color: #64748b; border-top: 1px solid #e2e8f0;">
              Labels Bank © ${year} | Thank you for choosing our service
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

// Send new order notification to admin
const sendNewOrderEmailToAdmin = async (
  orderId,
  userName,
  userEmail,
  labelsData,
  adminPanelLink,
  year,
  adminEmail
) => {
  const subject = "New Order Received - Labels Bank";
  const html = newOrderNotificationToAdmin(
    orderId,
    userName,
    userEmail,
    adminPanelLink,
    labelsData,
    year
  );

  try {
    await sendEmail(adminEmail, subject, html);
    return true;
  } catch (error) {
    console.error("Failed to send email to admin:", error);
    return false;
  }
};

// Send order completion notification to user
const sendOrderCompletedEmailToUser = async (userName, orderId, userDownloadLink, userDashboardLink, year, userEmail) => {
  const subject = "Your Order is Ready - Labels Bank";
  const html = orderCompletedNotificationToUser(userName, orderId, userDownloadLink, userDashboardLink, year);

  try {
    await sendEmail(userEmail, subject, html);
    return true;
  } catch (error) {
    console.error("Failed to send email to user:", error);
    return false;
  }
};

module.exports = {
  sendNewOrderEmailToAdmin,
  sendOrderCompletedEmailToUser,
};