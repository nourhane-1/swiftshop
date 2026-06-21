const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: `"SwiftShop" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log('Email sent to:', to);
  } catch (err) {
    console.error('Email sending failed:', err.message);
  }
};

const sendWelcomeEmail = async (userEmail, userName) => {
  await sendEmail({
    to: userEmail,
    subject: '🎉 Welcome to SwiftShop!',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
        <div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);padding:30px;text-align:center;border-radius:8px 8px 0 0;">
          <h1 style="color:white;margin:0;">Welcome to SwiftShop! 🛍️</h1>
        </div>
        <div style="padding:30px;">
          <h2 style="color:#1f2937;">Hi ${userName}!</h2>
          <p style="color:#6b7280;">We're excited to have you on board. Start shopping now!</p>
        </div>
      </div>
    `
  });
};

const sendOrderConfirmationEmail = async (userEmail, userName, order) => {
  await sendEmail({
    to: userEmail,
    subject: `✅ Order Confirmed - ${order.orderNumber}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:30px;">
        <h1 style="color:#4f46e5;">Order Confirmed!</h1>
        <p>Hi ${userName}, your order <strong>${order.orderNumber}</strong> has been placed.</p>
        <p>Total: <strong>${order.total} EGP</strong></p>
      </div>
    `
  });
};

module.exports = { sendEmail, sendWelcomeEmail, sendOrderConfirmationEmail };