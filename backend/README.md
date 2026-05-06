# Ambai Travel Platform - Backend API

Complete backend API for the Ambai Travel Platform built with Node.js, Express, and MongoDB.

## 🚀 Features

- ✅ User Authentication (JWT)
- ✅ Admin Management
- ✅ Travel Package Management
- ✅ Booking System
- ✅ Payment Integration (Razorpay)
- ✅ Email Notifications
- ✅ AI Chatbot Integration
- ✅ Role-Based Access Control

## 📋 Prerequisites

- Node.js 14+
- MongoDB local or MongoDB Atlas
- Razorpay Account (for payments)
- Gmail Account (for email notifications)

## 🔧 Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   - MongoDB URI
   - JWT Secret
   - Razorpay Keys
   - Email Configuration
   - Admin Secret Key

3. **Start the server**
   ```bash
   npm start          # Production
   npm run dev        # Development with nodemon
   ```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/admin-register` - Register admin
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update profile (Protected)

### Packages
- `GET /api/packages` - Get all packages
- `GET /api/packages/:id` - Get single package
- `GET /api/packages/search` - Search packages
- `POST /api/packages` - Create package (Admin)
- `PUT /api/packages/:id` - Update package (Admin)
- `DELETE /api/packages/:id` - Delete package (Admin)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get booking details (Protected)
- `PUT /api/bookings/:id` - Update booking (Admin)
- `DELETE /api/bookings/:id` - Cancel booking (Protected)
- `GET /api/bookings/admin/all` - Get all bookings (Admin)

### Payment
- `POST /api/payment/create-order` - Create Razorpay order (Protected)
- `POST /api/payment/verify` - Verify payment (Protected)
- `GET /api/payment/status/:bookingId` - Get payment status (Protected)

### Chat
- `POST /api/chat` - Send message to chatbot

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   ├── Package.js           # Package schema
│   ├── Booking.js           # Booking schema
│   ├── Review.js            # Review schema
│   └── Wishlist.js          # Wishlist schema
├── controllers/
│   ├── authController.js    # Auth logic
│   ├── packageController.js # Package logic
│   ├── bookingController.js # Booking logic
│   ├── paymentController.js # Payment logic
│   └── chatController.js    # Chat logic
├── routes/
│   ├── authRoutes.js        # Auth routes
│   ├── packageRoutes.js     # Package routes
│   ├── bookingRoutes.js     # Booking routes
│   ├── paymentRoutes.js     # Payment routes
│   └── chatRoutes.js        # Chat routes
├── middleware/
│   ├── authMiddleware.js    # JWT verification
│   ├── roleMiddleware.js    # Role-based access
│   └── errorMiddleware.js   # Error handling
├── utils/
│   └── sendEmail.js         # Email utilities
├── server.js                # Express app setup
├── package.json             # Dependencies
├── .env                     # Environment variables
└── README.md                # This file
```

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## 💳 Payment Integration

Payment is handled via Razorpay:
1. Create order using `/api/payment/create-order`
2. Complete payment in frontend
3. Verify payment signature using `/api/payment/verify`
4. Update booking status to confirmed

## 📧 Email Notifications

Email notifications are sent for:
- Booking confirmation
- Payment success
- Booking cancellation

Configure Gmail in `.env`:
```
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=app_specific_password
```

## 🤖 Chatbot

The chatbot provides quick responses to common travel-related questions. It can be extended with OpenAI API integration.

## ⚙️ Configuration Options

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | localhost:27017 |
| PORT | Server port | 5000 |
| JWT_SECRET | JWT signing secret | your-secret-key |
| ADMIN_SECRET_KEY | Admin registration key | admin_secret_key_123 |
| RAZORPAY_KEY_ID | Razorpay public key | - |
| RAZORPAY_KEY_SECRET | Razorpay secret key | - |
| EMAIL_USER | Gmail address | - |
| EMAIL_PASSWORD | Gmail app password | - |

## 🧪 Testing

You can test the API using Postman or any HTTP client:

### Example: Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Example: Get All Packages
```bash
curl -X GET http://localhost:5000/api/packages
```

### Example: Create Package (Admin)
```bash
curl -X POST http://localhost:5000/api/packages \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Bali Paradise",
    "description": "7 days in beautiful Bali",
    "location": "Bali, Indonesia",
    "price": 25000,
    "duration": 7,
    "category": "international"
  }'
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or MongoDB Atlas credentials are correct
- Check MONGODB_URI in .env

### JWT Token Expired
- Token expires in 7 days by default
- User needs to login again to get a new token

### Email Not Sending
- Enable "Less secure app access" in Gmail settings
- Use App-specific password for Gmail
- Check EMAIL_USER and EMAIL_PASSWORD in .env

### CORS Error
- Ensure FRONTEND_URL in .env matches your frontend URL
- Check CORS configuration in server.js

## 📝 License

This project is part of Ambai Travel Platform.

## 👥 Support

For support, contact: support@ambaitravel.com
