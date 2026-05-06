# Ambai Travel Platform - Backend Project Structure

## Directory Structure

```
backend/
├── config/
│   └── db.js                    # MongoDB connection configuration
│
├── models/
│   ├── User.js                  # User schema with authentication
│   ├── Package.js               # Travel package schema
│   ├── Booking.js               # Booking details schema
│   ├── Review.js                # Package review schema
│   └── Wishlist.js              # User wishlist schema
│
├── controllers/
│   ├── authController.js        # Authentication logic (register, login, profile)
│   ├── packageController.js     # Package CRUD operations & search
│   ├── bookingController.js     # Booking management
│   ├── paymentController.js     # Razorpay payment handling
│   └── chatController.js        # AI chatbot responses
│
├── routes/
│   ├── authRoutes.js            # /api/auth endpoints
│   ├── packageRoutes.js         # /api/packages endpoints
│   ├── bookingRoutes.js         # /api/bookings endpoints
│   ├── paymentRoutes.js         # /api/payment endpoints
│   └── chatRoutes.js            # /api/chat endpoints
│
├── middleware/
│   ├── authMiddleware.js        # JWT token verification
│   ├── roleMiddleware.js        # Role-based access control
│   └── errorMiddleware.js       # Global error handling
│
├── utils/
│   └── sendEmail.js             # Email notification utilities
│
├── server.js                    # Express app setup & server initialization
├── package.json                 # Project dependencies & scripts
├── .env                         # Environment variables (not in git)
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore patterns
├── README.md                    # Project documentation
├── SETUP_GUIDE.md               # Setup & deployment guide
├── API_ENDPOINTS.md             # API documentation
└── PROJECT_STRUCTURE.md         # This file
```

## File Details

### 📁 config/db.js
- Connects to MongoDB using Mongoose
- Exports connection function
- Handles connection errors
- Supports local MongoDB or MongoDB Atlas

### 📁 models/

#### User.js
- Email (unique)
- Password (bcrypt hashed)
- Name, phone, address
- Role (user/admin)
- Profile image
- Timestamps
- Methods: comparePassword()

#### Package.js
- Name, description, location
- Latitude/longitude coordinates
- Price and original price
- Duration and max people
- Highlights array
- Itinerary (day-by-day breakdown)
- Inclusions and exclusions
- Rating and reviews reference
- Category enum
- Created by admin reference
- Timestamps

#### Booking.js
- User reference
- Package reference
- Number of travelers
- Travel date
- Total price
- Status (pending/confirmed/completed/cancelled)
- Payment details (Razorpay)
- Traveler info (firstName, lastName, email, phone)
- Special requests
- Timestamps

#### Review.js
- Package reference
- User reference
- Rating (1-5)
- Title and comment
- Verified status
- Timestamps

#### Wishlist.js
- User reference (unique)
- Array of package references
- Timestamps

### 📁 controllers/

#### authController.js
**Exports:**
- `register()` - User registration with validation
- `login()` - User login with password verification
- `adminRegister()` - Admin registration with secret key
- `getProfile()` - Fetch user profile
- `updateProfile()` - Update user information
- `generateToken()` - JWT token generation

#### packageController.js
**Exports:**
- `getAllPackages()` - Get packages with filters & search
- `getPackageById()` - Get single package details
- `createPackage()` - Create new package (admin)
- `updatePackage()` - Update package (admin)
- `deletePackage()` - Soft delete package (admin)
- `searchPackages()` - Advanced search

#### bookingController.js
**Exports:**
- `createBooking()` - Create new booking
- `getUserBookings()` - Get user's bookings
- `getBookingById()` - Get booking details
- `updateBookingStatus()` - Update status (admin)
- `getAllBookings()` - Get all bookings (admin)
- `cancelBooking()` - Cancel booking

#### paymentController.js
**Exports:**
- `createOrder()` - Create Razorpay order
- `verifyPayment()` - Verify payment signature
- `getPaymentStatus()` - Check payment status

#### chatController.js
**Exports:**
- `chat()` - Process user message
- `getChatResponse()` - Generate AI response

### 📁 routes/

#### authRoutes.js
```
POST   /register                 - Register user
POST   /login                    - Login user
POST   /admin-register           - Register admin
GET    /profile                  - Get profile (protected)
PUT    /profile                  - Update profile (protected)
```

#### packageRoutes.js
```
GET    /                         - Get all packages
GET    /search                   - Search packages
GET    /:id                      - Get single package
POST   /                         - Create package (admin)
PUT    /:id                      - Update package (admin)
DELETE /:id                      - Delete package (admin)
```

#### bookingRoutes.js
```
POST   /                         - Create booking (protected)
GET    /                         - Get user bookings (protected)
GET    /:id                      - Get booking details (protected)
PUT    /:id                      - Update booking (protected)
DELETE /:id                      - Cancel booking (protected)
GET    /admin/all                - Get all bookings (admin)
```

#### paymentRoutes.js
```
POST   /create-order             - Create order (protected)
POST   /verify                   - Verify payment (protected)
GET    /status/:bookingId        - Get status (protected)
```

#### chatRoutes.js
```
POST   /                         - Send message
```

### 📁 middleware/

#### authMiddleware.js
- Extracts JWT from Authorization header
- Verifies token signature
- Attaches user data to request
- Returns 401 if token invalid/missing

#### roleMiddleware.js
- Takes array of allowed roles
- Checks if user role is authorized
- Returns 403 if insufficient permissions

#### errorMiddleware.js
- Global error handler
- Logs errors with timestamp
- Formats error responses
- Includes stack trace in development

### 📁 utils/

#### sendEmail.js
**Exports:**
- `sendEmail(to, subject, htmlContent)` - Send email via Nodemailer
- `bookingConfirmationEmail()` - Booking confirmation template
- `paymentSuccessEmail()` - Payment success template

### 📄 server.js
- Express app initialization
- CORS configuration
- Body parser middleware
- Database connection
- Route registration
- Error handling
- Server startup on PORT 5000

### 📄 package.json
**Dependencies:**
- express 4.18.2
- mongoose 7.5.0
- jsonwebtoken 9.1.0
- bcryptjs 2.4.3
- nodemailer 6.9.6
- razorpay 2.9.2
- express-validator 7.0.0
- cors 2.8.5
- dotenv 16.3.1
- axios 1.5.0

**Scripts:**
- `start` - Run production server
- `dev` - Run with nodemon for development

### 📄 .env
Template environment variables:
- Database configuration
- Server settings
- JWT secrets
- Email credentials
- Payment gateway keys
- Admin secret key

## Data Flow Diagram

```
Client (Frontend)
    ↓
API Request → Express Server
    ↓
Routes (authRoutes, packageRoutes, etc.)
    ↓
Middleware (authMiddleware, roleMiddleware)
    ↓
Controllers (Logic Layer)
    ↓
Models (Data Layer) → MongoDB
    ↓
Response JSON
    ↓
Client (Frontend)
```

## Authentication Flow

```
User Login
    ↓
authController.login()
    ↓
Compare password with bcryptjs
    ↓
Generate JWT token
    ↓
Return token to client
    ↓
Client stores token in localStorage
    ↓
For protected routes:
    ↓
Include token in Authorization header
    ↓
authMiddleware verifies token
    ↓
Attach user info to request
    ↓
Controller processes request
```

## Booking Flow

```
User creates booking
    ↓
createBooking() validates data
    ↓
Check package availability
    ↓
Calculate total price
    ↓
Create Booking document
    ↓
Send confirmation email
    ↓
Create Razorpay order
    ↓
User completes payment
    ↓
verifyPayment() verifies signature
    ↓
Update booking status to confirmed
    ↓
Send payment success email
```

## Security Features

1. **JWT Authentication**
   - Token expires in 7 days
   - Verified on protected routes
   - User ID embedded in token

2. **Password Security**
   - bcryptjs hashing with salt
   - Pre-save hook in User model
   - comparePassword() method for validation

3. **Role-Based Access Control**
   - User vs Admin roles
   - Middleware checks permissions
   - Admin-only operations protected

4. **Input Validation**
   - express-validator on auth routes
   - Mongoose schema validation
   - Email format validation

5. **CORS Protection**
   - Whitelist frontend URL
   - Credentials enabled
   - Configured in server.js

## Deployment Considerations

1. **Environment Variables**
   - Use strong JWT secrets
   - Database credentials in .env
   - Never commit .env to git

2. **Database**
   - Use MongoDB Atlas for production
   - Enable connection encryption
   - Set up backups

3. **Email**
   - Use production SMTP service
   - Consider SendGrid or Mailgun
   - Set up email rate limiting

4. **Payments**
   - Use production Razorpay keys
   - Verify signatures properly
   - Handle webhook events

5. **Monitoring**
   - Set up error logging (Sentry)
   - Monitor database performance
   - Track API usage

## Future Enhancements

- [ ] Pagination for API endpoints
- [ ] Rate limiting
- [ ] Caching with Redis
- [ ] WebSocket for real-time notifications
- [ ] OpenAI API integration
- [ ] Advanced analytics
- [ ] Multi-currency support
- [ ] Admin dashboard APIs
- [ ] Review and rating system
- [ ] Wishlist management endpoints

## Testing

Run tests with:
```bash
npm test
```

Test coverage needed for:
- Authentication endpoints
- Package CRUD operations
- Booking system
- Payment verification
- Error handling

## Contributing

1. Create feature branch
2. Follow code style
3. Write tests
4. Submit pull request
5. Code review required

## License

This project is part of Ambai Travel Platform.
