const express = require('express');
const router = express.Router();
const {
  getCurrentWeather,
  getForecast,
  getAirQuality,
  getAlerts,
  geocodeCity,
} = require('../controllers/weatherController');

router.get('/current', getCurrentWeather);
router.get('/forecast', getForecast);
router.get('/air-quality', getAirQuality);
router.get('/alerts', getAlerts);
router.get('/geocode', geocodeCity);

module.exports = router;
