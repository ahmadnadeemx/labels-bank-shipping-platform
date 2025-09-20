const sendEmail = require("../../utils/sendEmail");

const sendOTPEmail = async (to, otp) => {
  const subject = "Your Label Bank Verification Code";
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Label Bank Verification</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, Helvetica, sans-serif; background-color: #f7f7f7;">
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        <!-- Header -->
        <tr>
            <td style="padding: 30px 30px 20px; text-align: center; background-color: #2c5aa0; border-radius: 8px 8px 0 0;">
                <img src="https://labelbank.com/logo.png" alt="Label Bank Logo" width="180" style="max-width: 180px;">
            </td>
        </tr>
        
        <!-- Content -->
        <tr>
            <td style="padding: 30px;">
                <h2 style="color: #2c5aa0; margin-top: 0; font-weight: 600;">Account Verification Required</h2>
                <p style="color: #333333; line-height: 1.6; margin-bottom: 25px;">Thank you for choosing Label Bank for your e-commerce labeling needs. To complete your registration and access our premium labeling solutions, please verify your email address using the OTP below:</p>
                
                <!-- OTP Box -->
                <div style="text-align: center; margin: 30px 0;">
                    <div style="display: inline-block; background-color: #f2f7ff; padding: 15px 25px; border: 2px dashed #2c5aa0; border-radius: 8px; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #2c5aa0;">
                        ${otp}
                    </div>
                </div>
                
                <p style="color: #666666; line-height: 1.6; font-size: 14px;">This verification code will expire in <strong style="color: #e74c3c;">10 minutes</strong>. For security reasons, please do not share this code with anyone.</p>
                
                <p style="color: #666666; line-height: 1.6;">If you didn't request this code, please ignore this email or contact our support team if you have concerns.</p>
            </td>
        </tr>
        
        <!-- Footer -->
        <tr>
            <td style="padding: 20px 30px; background-color: #f8f9fa; border-radius: 0 0 8px 8px;">
                <p style="margin: 0; color: #666666; font-size: 12px; line-height: 1.5;">This email was sent to ${to} because you initiated a registration with Label Bank.</p>
                <p style="margin: 15px 0 0; color: #999999; font-size: 12px;">© ${new Date().getFullYear()} Label Bank. All rights reserved.<br>
                Professional e-commerce labeling solutions for businesses worldwide.</p>
                
                <p style="margin: 20px 0 0; font-size: 12px;">
                    <a href="https://labelbank.com/contact" style="color: #2c5aa0; text-decoration: none; margin-right: 15px;">Contact Support</a>
                    <a href="https://labelbank.com/privacy" style="color: #2c5aa0; text-decoration: none; margin-right: 15px;">Privacy Policy</a>
                    <a href="https://labelbank.com/terms" style="color: #2c5aa0; text-decoration: none;">Terms of Service</a>
                </p>
            </td>
        </tr>
    </table>
</body>
</html>
    `;

  try {
    await sendEmail(to, subject, html);
  } catch (error) {
    // console.log(error);
    throw new Error("Error sending OTP email");
  }
};

module.exports = sendOTPEmail;