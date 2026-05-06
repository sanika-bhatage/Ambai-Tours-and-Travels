# Ambai Travel Platform - API Endpoints Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Protected routes require JWT token in header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
```
POST /auth/register
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 2. Login User
```
POST /auth/login
Content-Type: application/json

Body:
{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### 3. Register Admin
```
POST /auth/admin-register
Content-Type: application/json

Body:
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "password123",
  "secretKey": "admin_secret_key_123"
}

Response: 201
{
  "success": true,
  "message": "Admin registered successfully",
  "token": "jwt_token",
  "user": {
    "id": "admin_id",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

### 4. Get User Profile
```
GET /auth/profile
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": "123 Main St",
    "city": "Mumbai",
    "country": "India",
    "role": "user",
    "profileImage": null,
    "isActive": true
  }
}
```

### 5. Update User Profile
```
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "name": "John Updated",
  "phone": "9876543210",
  "address": "123 New Street",
  "city": "Mumbai",
  "country": "India",
  "profileImage": "url"
}

Response: 200
{
  "success": true,
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

## 📦 Package Endpoints

### 1. Get All Packages
```
GET /packages?category=india&minPrice=10000&maxPrice=50000&search=bali

Query Parameters:
- category: india | international | adventure | beach | mountain | cultural
- minPrice: minimum price filter
- maxPrice: maximum price filter
- search: search term

Response: 200
{
  "success": true,
  "count": 10,
  "packages": [
    {
      "id": "package_id",
      "name": "Bali Paradise",
      "description": "7 days in beautiful Bali",
      "location": "Bali, Indonesia",
      "price": 25000,
      "originalPrice": 30000,
      "duration": 7,
      "maxPeople": 30,
      "highlights": ["Beach", "Temples", "Culture"],
      "category": "international",
      "rating": 4.5,
      "availability": 15,
      "isActive": true
    }
  ]
}
```

### 2. Get Single Package
```
GET /packages/:id

Response: 200
{
  "success": true,
  "package": {
    "id": "package_id",
    "name": "Bali Paradise",
    "description": "7 days in beautiful Bali",
    "location": "Bali, Indonesia",
    "latitude": -8.6500,
    "longitude": 115.2167,
    "price": 25000,
    "originalPrice": 30000,
    "duration": 7,
    "maxPeople": 30,
    "highlights": ["Beach", "Temples", "Culture"],
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Bali",
        "description": "Welcome to Bali"
      }
    ],
    "inclusions": ["Flight", "Hotel", "Meals"],
    "exclusions": ["Travel Insurance"],
    "rating": 4.5,
    "reviews": [],
    "category": "international",
    "availability": 15,
    "createdBy": { ... },
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  }
}
```

### 3. Search Packages
```
GET /packages/search?destination=bali&budget=30000&duration=7

Query Parameters:
- destination: destination name
- budget: maximum budget
- duration: maximum duration

Response: 200
{
  "success": true,
  "count": 5,
  "packages": [ ... ]
}
```

### 4. Create Package (Admin)
```
POST /packages
Authorization: Bearer <admin_token>
Content-Type: application/json

Body:
{
  "name": "Bali Paradise",
  "description": "7 days in beautiful Bali",
  "image": "image_url",
  "location": "Bali, Indonesia",
  "latitude": -8.6500,
  "longitude": 115.2167,
  "price": 25000,
  "originalPrice": 30000,
  "duration": 7,
  "maxPeople": 30,
  "highlights": ["Beach", "Temples", "Culture"],
  "itinerary": [
    {
      "day": 1,
      "title": "Arrival",
      "description": "Welcome"
    }
  ],
  "inclusions": ["Flight", "Hotel", "Meals"],
  "exclusions": ["Travel Insurance"],
  "category": "international",
  "availability": 30
}

Response: 201
{
  "success": true,
  "message": "Package created successfully",
  "package": { ... }
}
```

### 5. Update Package (Admin)
```
PUT /packages/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

Body: { updated fields }

Response: 200
{
  "success": true,
  "message": "Package updated successfully",
  "package": { ... }
}
```

### 6. Delete Package (Admin)
```
DELETE /packages/:id
Authorization: Bearer <admin_token>

Response: 200
{
  "success": true,
  "message": "Package deleted successfully"
}
```

---

## 🎫 Booking Endpoints

### 1. Create Booking
```
POST /bookings
Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "packageId": "package_id",
  "travelers": 2,
  "travelDate": "2024-06-01",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "specialRequests": "Extra bed needed"
}

Response: 201
{
  "success": true,
  "message": "Booking created successfully",
  "booking": {
    "id": "booking_id",
    "user": "user_id",
    "package": "package_id",
    "travelers": 2,
    "travelDate": "2024-06-01",
    "totalPrice": 50000,
    "status": "pending",
    "paymentStatus": "pending",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "specialRequests": "Extra bed needed",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### 2. Get User Bookings
```
GET /bookings
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "count": 2,
  "bookings": [ ... ]
}
```

### 3. Get Single Booking
```
GET /bookings/:id
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "booking": { ... }
}
```

### 4. Get All Bookings (Admin)
```
GET /bookings/admin/all
Authorization: Bearer <admin_token>

Response: 200
{
  "success": true,
  "count": 50,
  "bookings": [ ... ]
}
```

### 5. Update Booking Status (Admin)
```
PUT /bookings/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

Body:
{
  "status": "confirmed"
}

Response: 200
{
  "success": true,
  "message": "Booking status updated",
  "booking": { ... }
}
```

### 6. Cancel Booking
```
DELETE /bookings/:id
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "message": "Booking cancelled successfully",
  "booking": { ... }
}
```

---

## 💳 Payment Endpoints

### 1. Create Payment Order
```
POST /payment/create-order
Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "bookingId": "booking_id"
}

Response: 200
{
  "success": true,
  "order": {
    "id": "order_id",
    "entity": "order",
    "amount": 5000000,
    "amount_paid": 0,
    "amount_due": 5000000,
    "currency": "INR",
    "receipt": "booking_id",
    "status": "created",
    "attempts": 0,
    "notes": [],
    "created_at": 1234567890
  }
}
```

### 2. Verify Payment
```
POST /payment/verify
Authorization: Bearer <token>
Content-Type: application/json

Body:
{
  "bookingId": "booking_id",
  "razorpayPaymentId": "pay_xxx",
  "razorpayOrderId": "order_xxx",
  "razorpaySignature": "signature_xxx"
}

Response: 200
{
  "success": true,
  "message": "Payment verified successfully",
  "booking": {
    "id": "booking_id",
    "paymentStatus": "completed",
    "status": "confirmed",
    ...
  }
}
```

### 3. Get Payment Status
```
GET /payment/status/:bookingId
Authorization: Bearer <token>

Response: 200
{
  "success": true,
  "paymentStatus": "completed",
  "status": "confirmed"
}
```

---

## 💬 Chat Endpoints

### 1. Send Message
```
POST /chat
Content-Type: application/json

Body:
{
  "message": "What packages do you have for Bali?"
}

Response: 200
{
  "success": true,
  "reply": "We offer various travel packages to destinations across India and internationally. Would you like to know about specific destinations?",
  "message": "Chat response generated"
}
```

---

## Error Responses

All error responses follow this format:

```
{
  "success": false,
  "message": "Error description",
  "error": "Additional error details"
}
```

### HTTP Status Codes
- **200**: OK
- **201**: Created
- **400**: Bad Request
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not Found
- **500**: Internal Server Error

---

## Rate Limiting

- No rate limiting implemented yet
- Recommended: Implement rate limiting in production

## Pagination

Currently supported via query parameters. Will be implemented in future versions:
```
GET /packages?page=1&limit=10
```

---

## Webhooks

Webhooks for payment updates coming soon.

---

## SDK/Client Libraries

Official SDKs coming soon for:
- JavaScript/TypeScript
- Python
- React Native

---

## Support

For API support: support@ambaitravel.com
