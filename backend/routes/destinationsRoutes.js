const express = require('express');
const destinationsController = require('../controllers/destinationsController');

const router = express.Router();

router.get('/', destinationsController.getDestinations);
router.get('/type', destinationsController.getDestinationsByType);
router.get('/search', destinationsController.searchDestinations);

module.exports = router;
