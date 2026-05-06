import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Packages
export const getPackages = () => api.get('/packages');
export const getPackageById = (id) => api.get(`/packages/${id}`);
export const searchPackages = (params) => api.get('/packages/search', { params });
export const createPackage = (data) => api.post('/packages', data);
export const updatePackage = (id, data) => api.put(`/packages/${id}`, data);
export const deletePackage = (id) => api.delete(`/packages/${id}`);

// Bookings
export const getBookings = () => api.get('/bookings');
export const createBooking = (data) => api.post('/bookings', data);
export const getBookingById = (id) => api.get(`/bookings/${id}`);
export const updateBookingStatus = (id, status) => api.put(`/bookings/${id}`, { status });
export const cancelBooking = (id) => api.delete(`/bookings/${id}`);
export const getAllBookings = () => api.get('/bookings/admin/all');

// Chat
export const sendChatMessage = (message) => api.post('/chat', { message });

// Payment - FIXED ENDPOINTS
export const createPaymentOrder = (bookingId) => api.post('/payment/create-order', { bookingId });
export const verifyPayment = (bookingId, razorpayPaymentId, razorpayOrderId, razorpaySignature) => 
  api.post('/payment/verify', { bookingId, razorpayPaymentId, razorpayOrderId, razorpaySignature });
export const getPaymentStatus = (bookingId) => api.get(`/payment/status/${bookingId}`);

// Auth
export const loginUser = (email, password) => api.post('/auth/login', { email, password });
export const registerUser = (name, email, password) => api.post('/auth/register', { name, email, password });
export const adminRegister = (name, email, password, secretKey) => 
  api.post('/auth/admin-register', { name, email, password, secretKey });
export const getUserProfile = () => api.get('/auth/profile');
export const updateProfile = (data) => api.put('/auth/profile', data);

// Wishlist - NEW ROUTES
export const getWishlist = () => api.get('/wishlist');
export const addToWishlist = (packageId) => api.post('/wishlist', { packageId });
export const removeFromWishlist = (packageId) => api.delete(`/wishlist/${packageId}`);

// Destinations - NEW ROUTES
export const getDestinations = () => api.get('/destinations');
export const getDestinationsByType = (type) => api.get(`/destinations?type=${type}`);

export default api;
