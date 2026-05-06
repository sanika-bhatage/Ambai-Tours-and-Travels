const Package = require('../models/Package');

// @route   GET /api/destinations
// @desc    Get all unique destinations
// @access  Public
exports.getDestinations = async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true }).select('location category isForeign');

    // Get unique locations
    const locations = [...new Set(packages.map((pkg) => pkg.location))];

    res.status(200).json({
      success: true,
      locations,
      totalDestinations: locations.length,
    });
  } catch (error) {
    console.error('Get destinations error:', error);
    res.status(500).json({ message: 'Error fetching destinations', error: error.message });
  }
};

// @route   GET /api/destinations?type=india|international
// @desc    Get destinations by type
// @access  Public
exports.getDestinationsByType = async (req, res) => {
  try {
    const { type } = req.query;

    let query = { isActive: true };

    if (type === 'india') {
      query.isForeign = false;
    } else if (type === 'international') {
      query.isForeign = true;
    }

    const packages = await Package.find(query)
      .select('name location price category isForeign rating')
      .limit(20);

    res.status(200).json({
      success: true,
      type: type || 'all',
      destinations: packages,
      count: packages.length,
    });
  } catch (error) {
    console.error('Get destinations by type error:', error);
    res.status(500).json({ message: 'Error fetching destinations', error: error.message });
  }
};

// @route   GET /api/destinations/search?q=location
// @desc    Search destinations
// @access  Public
exports.searchDestinations = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query required' });
    }

    const packages = await Package.find({
      isActive: true,
      $or: [
        { location: { $regex: q, $options: 'i' } },
        { name: { $regex: q, $options: 'i' } },
      ],
    })
      .select('name location price category isForeign rating')
      .limit(10);

    res.status(200).json({
      success: true,
      query: q,
      results: packages,
      count: packages.length,
    });
  } catch (error) {
    console.error('Search destinations error:', error);
    res.status(500).json({ message: 'Error searching destinations', error: error.message });
  }
};
