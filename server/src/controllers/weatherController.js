const axios = require('axios');
const config = require('../config/openweather');
const { getCacheKey, getFromCache, setInCache } = require('../utils/cache');

const getCurrentWeather = async (req, res, next) => {
  try {
    const { city, lat, lon } = req.query;

    if (!city && (!lat || !lon)) {
      return res.status(400).json({
        error: 'Invalid parameters',
        message: 'Provide either city name or lat/lon coordinates',
      });
    }

    const cacheKey = getCacheKey('current', { city, lat, lon });
    const cachedData = getFromCache(cacheKey);

    if (cachedData) {
      return res.json(cachedData);
    }

    let params = {
      appid: config.API_KEY,
      units: 'metric',
    };

    if (city) {
      params.q = city;
    } else {
      params.lat = lat;
      params.lon = lon;
    }

    const response = await axios.get(`${config.BASE_URL}/weather`, { params });
    const data = {
      coord: response.data.coord,
      weather: response.data.weather,
      main: response.data.main,
      wind: response.data.wind,
      clouds: response.data.clouds,
      sys: response.data.sys,
      timezone: response.data.timezone,
      id: response.data.id,
      name: response.data.name,
      cod: response.data.cod,
    };

    setInCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

const getForecast = async (req, res, next) => {
  try {
    const { city, lat, lon } = req.query;

    if (!city && (!lat || !lon)) {
      return res.status(400).json({
        error: 'Invalid parameters',
        message: 'Provide either city name or lat/lon coordinates',
      });
    }

    const cacheKey = getCacheKey('forecast', { city, lat, lon });
    const cachedData = getFromCache(cacheKey);

    if (cachedData) {
      return res.json(cachedData);
    }

    let params = {
      appid: config.API_KEY,
      units: 'metric',
      cnt: 40,
    };

    if (city) {
      params.q = city;
    } else {
      params.lat = lat;
      params.lon = lon;
    }

    const response = await axios.get(config.FORECAST_URL, { params });
    const data = {
      list: response.data.list,
      city: response.data.city,
    };

    setInCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

const getAirQuality = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        error: 'Invalid parameters',
        message: 'Latitude and longitude are required',
      });
    }

    const cacheKey = getCacheKey('aqi', { lat, lon });
    const cachedData = getFromCache(cacheKey);

    if (cachedData) {
      return res.json(cachedData);
    }

    const params = {
      lat,
      lon,
      appid: config.API_KEY,
    };

    const response = await axios.get(config.AIR_QUALITY_URL, { params });
    const data = {
      coord: response.data.coord,
      list: response.data.list,
    };

    setInCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    next(error);
  }
};

const getAlerts = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        error: 'Invalid parameters',
        message: 'Latitude and longitude are required',
      });
    }

    const cacheKey = getCacheKey('alerts', { lat, lon });
    const cachedData = getFromCache(cacheKey);

    if (cachedData) {
      return res.json(cachedData);
    }

    const params = {
      lat,
      lon,
      appid: config.API_KEY,
    };

    const response = await axios.get(config.ALERTS_URL, { params });

    setInCache(cacheKey, response.data);
    res.json(response.data);
  } catch (error) {
    if (error.response?.status === 404) {
      return res.json({ alerts: [] });
    }
    next(error);
  }
};

const geocodeCity = async (req, res, next) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        error: 'Invalid parameters',
        message: 'City name (q) is required',
      });
    }

    const cacheKey = getCacheKey('geocode', { q });
    const cachedData = getFromCache(cacheKey);

    if (cachedData) {
      return res.json(cachedData);
    }

    const params = {
      q,
      appid: config.API_KEY,
      limit: 5,
    };

    const response = await axios.get(
      'https://api.openweathermap.org/geo/1.0/direct',
      { params }
    );

    setInCache(cacheKey, response.data);
    res.json(response.data);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCurrentWeather,
  getForecast,
  getAirQuality,
  getAlerts,
  geocodeCity,
};
