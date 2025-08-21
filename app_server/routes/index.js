const express = require('express');
const router = express.Router();
const ctrlLocations =
require('../controllers/location');
const ctrlOthers = require('../controllers/others');
router.get('/', ctrlLocations.homelist);
router.get('/location', ctrlLocations.locationInfo);
router.get('/about', ctrlOthers.about);
router.get('/location/review/new', ctrlLocations.addReview);
module.exports = router;