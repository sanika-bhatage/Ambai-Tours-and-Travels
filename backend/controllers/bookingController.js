const Booking = require('../models/Booking');
const Package = require('../models/Package');
const { sendEmail, bookingConfirmationEmail } = require('../utils/sendEmail');

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
exports.createBooking = async (req, res) => {
  try {
    const { packageId, travelers, travelDate, firstName, lastName, email, phone, specialRequests } = req.body;

    // Verify package exists
    const pkg = await Package.findById(packageId);
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    // Check availability
    if (pkg.availability < travelers) {
      return res.status(400).json({ message: 'Not enough slots available' });
    }

    const totalPrice = pkg.price * travelers;

    const booking = new Booking({
      user: req.user.id,
      package: packageId,
      travelers,
      travelDate,
      totalPrice,
      firstName,
      lastName,
      email,
      phone,
      specialRequests,
    });

    await booking.save();

    // Send confirmation email
    const emailContent = bookingConfirmationEmail(booking, pkg);
    await sendEmail(email, 'Booking Confirmation - Ambai Travel', emailContent);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
};

// @route   GET /api/bookings
// @desc    Get user's bookings
// @access  Private
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('package')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
exports.getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user')
      .populate('package');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (booking.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error('Get booking by ID error:', error);
    res.status(500).json({ message: 'Error fetching booking', error: error.message });
  }
};

// @route   PUT /api/bookings/:id
// @desc    Update booking status (admin only)
// @access  Private/Admin
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Booking status updated',
      booking,
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ message: 'Error updating booking', error: error.message });
  }
};

// @route   GET /api/bookings/admin/all
// @desc    Get all bookings (admin only)
// @access  Private/Admin
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user')
      .populate('package')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

// @route   DELETE /api/bookings/:id
// @desc    Cancel booking
// @access  Private
exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check authorization
    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      booking,
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Error cancelling booking', error: error.message });
  }
};
