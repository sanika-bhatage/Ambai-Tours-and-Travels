const Wishlist = require('../models/Wishlist');
const Package = require('../models/Package');

// @route   GET /api/wishlist
// @desc    Get user's wishlist
// @access  Private
exports.getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id }).populate('packages');

    if (!wishlist) {
      return res.status(200).json({
        success: true,
        packages: [],
      });
    }

    res.status(200).json({
      success: true,
      packages: wishlist.packages,
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({ message: 'Error fetching wishlist', error: error.message });
  }
};

// @route   POST /api/wishlist
// @desc    Add package to wishlist
// @access  Private
exports.addToWishlist = async (req, res) => {
  try {
    const { packageId } = req.body;

    // Verify package exists
    const pkg = await Package.findById(packageId);
    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    let wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      wishlist = new Wishlist({
        user: req.user.id,
        packages: [packageId],
      });
    } else {
      if (!wishlist.packages.includes(packageId)) {
        wishlist.packages.push(packageId);
      }
    }

    await wishlist.save();
    await wishlist.populate('packages');

    res.status(200).json({
      success: true,
      message: 'Package added to wishlist',
      packages: wishlist.packages,
    });
  } catch (error) {
    console.error('Add to wishlist error:', error);
    res.status(500).json({ message: 'Error adding to wishlist', error: error.message });
  }
};

// @route   DELETE /api/wishlist/:packageId
// @desc    Remove package from wishlist
// @access  Private
exports.removeFromWishlist = async (req, res) => {
  try {
    const { packageId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    wishlist.packages = wishlist.packages.filter((id) => id.toString() !== packageId);
    await wishlist.save();
    await wishlist.populate('packages');

    res.status(200).json({
      success: true,
      message: 'Package removed from wishlist',
      packages: wishlist.packages,
    });
  } catch (error) {
    console.error('Remove from wishlist error:', error);
    res.status(500).json({ message: 'Error removing from wishlist', error: error.message });
  }
};
