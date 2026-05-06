const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendEmail = async (to, subject, htmlContent) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html: htmlContent,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('❌ Email sending error:', error.message);
    return false;
  }
};

// Email templates
const bookingConfirmationEmail = (booking, packageData) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Booking Confirmation</h2>
      <p>Dear ${booking.firstName},</p>
      <p>Your booking has been confirmed. Here are the details:</p>
      
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Package:</strong> ${packageData.name}</p>
        <p><strong>Location:</strong> ${packageData.location}</p>
        <p><strong>Duration:</strong> ${packageData.duration} days</p>
        <p><strong>Travel Date:</strong> ${new Date(booking.travelDate).toLocaleDateString()}</p>
        <p><strong>Number of Travelers:</strong> ${booking.travelers}</p>
        <p><strong>Total Price:</strong> ₹${booking.totalPrice.toLocaleString('en-IN')}</p>
      </div>

      <p>Special Requests: ${booking.specialRequests || 'None'}</p>
      
      <p>Thank you for booking with Ambai Travel!</p>
      <p>For any queries, contact us at support@ambaitravel.com</p>
    </div>
  `;
};

const paymentSuccessEmail = (booking) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Payment Successful</h2>
      <p>Dear ${booking.firstName},</p>
      <p>Your payment has been received successfully.</p>
      
      <div style="background-color: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Booking ID:</strong> ${booking._id}</p>
        <p><strong>Amount Paid:</strong> ₹${booking.totalPrice.toLocaleString('en-IN')}</p>
        <p><strong>Payment Status:</strong> Completed</p>
      </div>

      <p>Your booking is now confirmed. Get ready for an amazing journey!</p>
    </div>
  `;
};

module.exports = {
  sendEmail,
  bookingConfirmationEmail,
  paymentSuccessEmail,
};
