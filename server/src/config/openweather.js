const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
const AIR_QUALITY_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';
const ALERTS_URL = 'https://api.openweathermap.org/data/3.0/alerts';

const API_KEY = process.env.OPENWEATHER_API_KEY;

if (!API_KEY) {
  console.error('❌ ERROR: OPENWEATHER_API_KEY is not set in .env file');
  process.exit(1);
}

module.exports = {
  BASE_URL,
  FORECAST_URL,
  AIR_QUALITY_URL,
  ALERTS_URL,
  API_KEY,
};
