# 🚀 Ambai Travel Platform - Quick Reference Guide

## ⚡ Quick Start (5 Minutes)

### Terminal 1: Start MongoDB
```bash
mongod
# Should show: "Waiting for connections on port 27017"
```

### Terminal 2: Start Backend
```bash
cd backend
npm run dev
# Should show: ✅ MongoDB connected successfully
#            ✅ Server running on port 5000
```

### Terminal 3: Start Frontend
```bash
cd frontend
npm run dev
# Should show: ➜  Local:   http://localhost:5173
```

### Terminal 4: Test API (Optional)
```bash
curl http://localhost:5000/api/health
# Returns: {"message":"Server is running"}
```

---

## 📚 API Quick Reference

### Auth
```bash
# Register
POST /api/auth/register
{"name":"John","email":"john@test.com","password":"123456"}

# Login
POST /api/auth/login
{"email":"john@test.com","password":"123456"}

# Get Profile (need token)
GET /api/auth/profile
Header: Authorization: Bearer <token>
```

### Packages
```bash
# Get all
GET /api/packages

# Get by ID
GET /api/packages/64f5a3c2b0a2c8d9e0f1g2h3

# Search
GET /api/packages/search?destination=bali&budget=30000

# Create (admin)
POST /api/packages
{"name":"Bali Tour","price":25000,"duration":7,...}
```

### Bookings
```bash
# Create
POST /api/bookings
{"packageId":"...","travelers":2,"travelDate":"2024-06-01",...}

# Get user bookings
GET /api/bookings
Header: Authorization: Bearer <token>

# Get all bookings (admin)
GET /api/bookings/admin/all
```

### Payment
```bash
# Create order
POST /api/payment/create-order
{"bookingId":"..."}
Header: Authorization: Bearer <token>

# Verify payment
POST /api/payment/verify
{"bookingId":"...","razorpayPaymentId":"...","razorpayOrderId":"...","razorpaySignature":"..."}
```

### Wishlist
```bash
# Get wishlist
GET /api/wishlist
Header: Authorization: Bearer <token>

# Add package
POST /api/wishlist
{"packageId":"..."}

# Remove package
DELETE /api/wishlist/<packageId>
```

### Chat
```bash
# Send message
POST /api/chat
{"message":"What packages do you have?"}
```

---

## 🗄️ Database Models Quick Reference

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'admin',
  phone: String,
  address: String,
  city: String,
  country: String,
  profileImage: String,
  isActive: Boolean,
  timestamps: { createdAt, updatedAt }
}
```

### Package
```javascript
{
  name: String,
  description: String,
  location: String,
  price: Number (INR),
  duration: Number (days),
  category: 'india' | 'international' | ...,
  isForeign: Boolean,
  latitude: Number,
  longitude: Number,
  highlights: [String],
  itinerary: [{day, title, description}],
  inclusions: [String],
  exclusions: [String],
  rating: Number (0-5),
  reviews: [ObjectId → Review],
  availability: Number,
  createdBy: ObjectId → User,
  isActive: Boolean,
  timestamps: { createdAt, updatedAt }
}
```

### Booking
```javascript
{
  user: ObjectId → User,
  package: ObjectId → Package,
  travelers: Number,
  travelDate: Date,
  totalPrice: Number,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled',
  paymentStatus: 'pending' | 'completed' | 'failed',
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  specialRequests: String,
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  timestamps: { createdAt, updatedAt }
}
```

### Review
```javascript
{
  package: ObjectId → Package,
  user: ObjectId → User,
  rating: Number (1-5),
  title: String,
  comment: String,
  verified: Boolean,
  timestamps: { createdAt, updatedAt }
}
```

### Wishlist
```javascript
{
  user: ObjectId → User (unique),
  packages: [ObjectId → Package],
  timestamps: { createdAt, updatedAt }
}
```

---

## 🔐 Authentication Quick Reference

### Get JWT Token
```bash
# Login to get token
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"123456"}'

# Response: {"token":"eyJhbGc...", "user":{...}}
```

### Use Token in Requests
```bash
# Extract token from login response and use in headers
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer eyJhbGc..."
```

### Token Expiry
- **Expires in:** 7 days
- **Stored in:** Frontend localStorage (key: `token`)
- **Sent in:** Authorization header as `Bearer <token>`

---

## ⚙️ Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Database
MONGODB_URI=mongodb://localhost:27017/ambai-travel

# JWT
JWT_SECRET=your_jwt_secret_key

# Admin
ADMIN_SECRET_KEY=admin_secret_key_123

# Email (optional)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Razorpay (optional)
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

---

## 🧪 Common Test Scenarios

### Scenario 1: Register & Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@test.com","password":"123456"}'
# Save token from response

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@test.com","password":"123456"}'
# Save new token
```

### Scenario 2: Create Package (Admin)
```bash
# First, register as admin
curl -X POST http://localhost:5000/api/auth/admin-register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Admin",
    "email":"admin@test.com",
    "password":"123456",
    "secretKey":"admin_secret_key_123"
  }'

# Then create package with admin token
curl -X POST http://localhost:5000/api/packages \
  -H "Authorization: Bearer <admin_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Bali Paradise",
    "description":"7 days in Bali",
    "location":"Bali, Indonesia",
    "price":25000,
    "duration":7,
    "category":"international",
    "isForeign":true
  }'
```

### Scenario 3: Create Booking
```bash
# User login (get token)
# Create booking
curl -X POST http://localhost:5000/api/bookings \
  -H "Authorization: Bearer <user_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "packageId":"64f5a3c2b0a2c8d9e0f1g2h3",
    "travelers":2,
    "travelDate":"2024-06-01",
    "firstName":"John",
    "lastName":"Doe",
    "email":"john@test.com",
    "phone":"9876543210",
    "specialRequests":"Window seat preferred"
  }'
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 5000 in use | `lsof -i :5000` then kill process |
| MongoDB not found | Run `mongod` in separate terminal |
| CORS error | Check FRONTEND_URL in backend .env |
| Token invalid | Re-login to get new token |
| API 404 error | Check endpoint name matches backend |
| Email not sent | Configure EMAIL_USER & EMAIL_PASSWORD |

---

## 📁 Important File Locations

| File | Location | Purpose |
|------|----------|---------|
| Frontend API config | `frontend/src/services/api.js` | All API calls |
| Backend entry | `backend/server.js` | Express app setup |
| Database config | `backend/config/db.js` | MongoDB connection |
| User model | `backend/models/User.js` | User schema |
| Package model | `backend/models/Package.js` | Package schema |
| Auth routes | `backend/routes/authRoutes.js` | Auth endpoints |

---

## 🔄 Complete API Endpoint List

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /api/auth/register | No | Register user |
| POST | /api/auth/login | No | Login user |
| POST | /api/auth/admin-register | No | Register admin |
| GET | /api/auth/profile | Yes | Get profile |
| PUT | /api/auth/profile | Yes | Update profile |
| GET | /api/packages | No | Get packages |
| GET | /api/packages/:id | No | Get package details |
| GET | /api/packages/search | No | Search packages |
| POST | /api/packages | Admin | Create package |
| PUT | /api/packages/:id | Admin | Update package |
| DELETE | /api/packages/:id | Admin | Delete package |
| POST | /api/bookings | Yes | Create booking |
| GET | /api/bookings | Yes | Get user bookings |
| GET | /api/bookings/:id | Yes | Get booking |
| PUT | /api/bookings/:id | Admin | Update booking |
| DELETE | /api/bookings/:id | Yes | Cancel booking |
| GET | /api/bookings/admin/all | Admin | Get all bookings |
| GET | /api/wishlist | Yes | Get wishlist |
| POST | /api/wishlist | Yes | Add to wishlist |
| DELETE | /api/wishlist/:id | Yes | Remove from wishlist |
| GET | /api/destinations | No | Get destinations |
| GET | /api/destinations?type=X | No | Filter destinations |
| GET | /api/destinations/search | No | Search destinations |
| POST | /api/payment/create-order | Yes | Create order |
| POST | /api/payment/verify | Yes | Verify payment |
| GET | /api/payment/status/:id | Yes | Get payment status |
| POST | /api/chat | No | Send chat message |
| GET | /api/health | No | Health check |

---

## 💡 Pro Tips

1. **Development:** Use `npm run dev` for auto-reload with nodemon
2. **Testing:** Use Postman or curl for API testing
3. **Debugging:** Check browser DevTools (F12) for frontend errors
4. **Logs:** Terminal shows backend logs with timestamps
5. **Database:** Use MongoDB Compass to view collections
6. **Tokens:** Save tokens from login for testing protected routes

---

## 🎯 Useful Commands

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev         # Start development server
npm start           # Start production server

# Frontend
cd frontend
npm install         # Install dependencies
npm run dev         # Start development server
npm run build       # Build for production

# Database
mongod              # Start MongoDB server
mongosh             # Connect to MongoDB CLI

# Testing
curl http://localhost:5000/api/health
curl http://localhost:5173  # Frontend

# Git (when ready)
git init
git add .
git commit -m "Initial commit: Ambai Travel Platform"
git remote add origin <repo_url>
git push origin main
```

---

## 📞 Support Checklist

Before asking for help, check:
- [ ] MongoDB is running (`mongod` in terminal)
- [ ] Backend is running (`npm run dev` shows port 5000)
- [ ] Frontend is running (`npm run dev` shows port 5173)
- [ ] .env files have correct configuration
- [ ] No CORS errors in browser console (F12)
- [ ] Backend logs show no errors
- [ ] API endpoint name matches backend routes

---

## ✨ Features at a Glance

- ✅ User authentication with JWT
- ✅ Admin dashboard with package management
- ✅ Travel package browsing & search
- ✅ Booking system with status tracking
- ✅ Razorpay payment integration
- ✅ Wishlist management
- ✅ Email notifications
- ✅ AI chatbot support
- ✅ Responsive design (mobile + desktop)
- ✅ Dark mode support

---

**Status:** ✅ READY TO USE  
**Platforms:** macOS | Windows | Linux  
**Database:** MongoDB (Local or Atlas)  
**API Version:** 1.0  

Happy coding! 🚀
