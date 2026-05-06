const express = require('express');
const bookingController = require('../controllers/bookingController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Private routes
router.post('/', authMiddleware, bookingController.createBooking);
router.get('/', authMiddleware, bookingController.getUserBookings);
router.get('/:id', authMiddleware, bookingController.getBookingById);
router.put('/:id', authMiddleware, bookingController.updateBookingStatus);
router.delete('/:id', authMiddleware, bookingController.cancelBooking);

// Admin routes
router.get(
  '/admin/all',
  authMiddleware,
  roleMiddleware(['admin']),
  bookingController.getAllBookings
);

module.exports = router;
