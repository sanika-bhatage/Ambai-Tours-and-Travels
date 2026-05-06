const express = require('express');
const packageController = require('../controllers/packageController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Public routes
router.get('/', packageController.getAllPackages);
router.get('/search', packageController.searchPackages);
router.get('/:id', packageController.getPackageById);

// Private/Admin routes
router.post(
  '/',
  authMiddleware,
  roleMiddleware(['admin']),
  packageController.createPackage
);

router.put(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  packageController.updatePackage
);

router.delete(
  '/:id',
  authMiddleware,
  roleMiddleware(['admin']),
  packageController.deletePackage
);

module.exports = router;
