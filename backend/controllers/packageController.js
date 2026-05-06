const Package = require('../models/Package');

// @route   GET /api/packages
// @desc    Get all packages
// @access  Public
exports.getAllPackages = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    let query = { isActive: true };

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = minPrice;
      if (maxPrice) query.price.$lte = maxPrice;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const packages = await Package.find(query).populate('reviews');

    res.status(200).json({
      success: true,
      count: packages.length,
      packages,
    });
  } catch (error) {
    console.error('Get all packages error:', error);
    res.status(500).json({ message: 'Error fetching packages', error: error.message });
  }
};

// @route   GET /api/packages/:id
// @desc    Get single package
// @access  Public
exports.getPackageById = async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id)
      .populate('reviews')
      .populate('createdBy', 'name email');

    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.status(200).json({
      success: true,
      package: pkg,
    });
  } catch (error) {
    console.error('Get package by ID error:', error);
    res.status(500).json({ message: 'Error fetching package', error: error.message });
  }
};

// @route   POST /api/packages
// @desc    Create new package (admin only)
// @access  Private/Admin
exports.createPackage = async (req, res) => {
  try {
    const pkg = new Package({
      ...req.body,
      createdBy: req.user.id,
    });

    await pkg.save();

    res.status(201).json({
      success: true,
      message: 'Package created successfully',
      package: pkg,
    });
  } catch (error) {
    console.error('Create package error:', error);
    res.status(500).json({ message: 'Error creating package', error: error.message });
  }
};

// @route   PUT /api/packages/:id
// @desc    Update package (admin only)
// @access  Private/Admin
exports.updatePackage = async (req, res) => {
  try {
    let pkg = await Package.findById(req.params.id);

    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    pkg = await Package.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Package updated successfully',
      package: pkg,
    });
  } catch (error) {
    console.error('Update package error:', error);
    res.status(500).json({ message: 'Error updating package', error: error.message });
  }
};

// @route   DELETE /api/packages/:id
// @desc    Delete package (admin only)
// @access  Private/Admin
exports.deletePackage = async (req, res) => {
  try {
    const pkg = await Package.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!pkg) {
      return res.status(404).json({ message: 'Package not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Package deleted successfully',
    });
  } catch (error) {
    console.error('Delete package error:', error);
    res.status(500).json({ message: 'Error deleting package', error: error.message });
  }
};

// @route   GET /api/packages/search
// @desc    Search packages
// @access  Public
exports.searchPackages = async (req, res) => {
  try {
    const { destination, budget, duration } = req.query;
    let query = { isActive: true };

    if (destination) {
      query.$or = [
        { name: { $regex: destination, $options: 'i' } },
        { location: { $regex: destination, $options: 'i' } },
      ];
    }

    if (budget) {
      query.price = { $lte: budget };
    }

    if (duration) {
      query.duration = { $lte: duration };
    }

    const packages = await Package.find(query);

    res.status(200).json({
      success: true,
      count: packages.length,
      packages,
    });
  } catch (error) {
    console.error('Search packages error:', error);
    res.status(500).json({ message: 'Error searching packages', error: error.message });
  }
};
