# Ambai Travel Platform - Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Copy `.env` file and update with your credentials:
```bash
cp .env.example .env
```

Edit `.env` with:
- **MONGODB_URI**: Your MongoDB connection string
- **JWT_SECRET**: Your secret key for JWT
- **RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET**: From Razorpay dashboard
- **EMAIL_USER & EMAIL_PASSWORD**: Gmail credentials for email notifications
- **ADMIN_SECRET_KEY**: Secret key for admin registration

### 3. Start the Server

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

Server will run on: `http://localhost:5000`

## Database Setup

### Option 1: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service
3. Create database:
   ```bash
   mongosh
   use ambai-travel
   ```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create cluster and get connection string
3. Add connection string to `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ambai-travel
   ```

## API Integration

### Frontend Configuration
Update frontend `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

### Testing APIs
Use Postman or cURL to test endpoints:

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

## Features Implemented

✅ **User Authentication**
- User registration & login
- Admin registration with secret key
- JWT token-based authentication
- Profile management

✅ **Package Management**
- View all packages with filters
- Search packages by destination, budget, duration
- CRUD operations (admin only)
- Category-based organization

✅ **Booking System**
- Create bookings with traveler details
- View user bookings
- Admin view all bookings
- Cancel bookings
- Email confirmation

✅ **Payment Processing**
- Razorpay integration
- Order creation and verification
- Secure payment handling
- Payment status tracking

✅ **Chatbot**
- AI-powered customer support
- Common travel questions
- 24/7 availability
- Extensible with OpenAI API

## Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control (RBAC)
- ✅ Input validation with express-validator
- ✅ CORS protection
- ✅ Environment variable configuration

## Troubleshooting

### Server won't start
- Check if port 5000 is available
- Verify MongoDB is running
- Check console for error messages

### Database connection error
- Ensure MongoDB URI is correct in `.env`
- For MongoDB Atlas, add IP to whitelist
- Check network connectivity

### Email not sending
- Verify Gmail credentials in `.env`
- Enable "Less secure apps" in Gmail
- Use App-specific password (recommended)

### CORS errors
- Update FRONTEND_URL in `.env`
- Ensure frontend origin matches CORS settings

## Next Steps

1. Configure all environment variables
2. Start MongoDB
3. Run `npm run dev`
4. Test APIs with Postman
5. Connect frontend to backend API

## Production Deployment

### Environment Variables for Production
```bash
NODE_ENV=production
PORT=5000
JWT_SECRET=<strong-secret-key>
ADMIN_SECRET_KEY=<strong-secret-key>
MONGODB_URI=<production-mongodb-uri>
RAZORPAY_KEY_ID=<production-razorpay-key>
RAZORPAY_KEY_SECRET=<production-razorpay-secret>
EMAIL_USER=<production-email>
EMAIL_PASSWORD=<production-app-password>
```

### Deployment Platforms
- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **AWS EC2**: Configure instance and deploy
- **DigitalOcean**: App Platform or Droplet
- **Render**: Connect GitHub repo

## API Documentation

See [API_ENDPOINTS.md](./API_ENDPOINTS.md) for detailed API documentation.

## Support

For issues or questions:
- Create an issue on GitHub
- Contact: support@ambaitravel.com
- Check existing documentation
