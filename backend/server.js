const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const errorMiddleware = require('./middleware/errorMiddleware');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// -------------------
// Middleware
// -------------------

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Simple request logger (for debugging)
app.use((req, res, next) => {
  console.log(`📩 ${req.method} ${req.url}`);
  next();
});

// -------------------
// Routes
// -------------------

// Root route (NEW - for browser test)
app.get('/', (req, res) => {
  res.send('🚀 Ambai Travel API is running...');
});

// Health check (keep early)
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

// API routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/packages', require('./routes/packageRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/chat', require('./routes/chatRoutes'));
app.use('/api/wishlist', require('./routes/wishlistRoutes'));
app.use('/api/destinations', require('./routes/destinationsRoutes'));

// -------------------
// Error Handling
// -------------------

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Route not found' });
});

// Custom error middleware
app.use(errorMiddleware);

// -------------------
// Server
// -------------------

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});